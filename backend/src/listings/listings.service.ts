import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ListingStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { QueryListingsDto } from './dto/query-listings.dto';
import { UpdateListingDto } from './dto/update-listing.dto';
import { listingSellerSelect, ListingWithSeller } from './listings.types';

@Injectable()
export class ListingsService {
  constructor(private readonly prisma: PrismaService) {}

  private rublesToKopecks(rubles: number): number {
    return rubles * 100;
  }

  private buildCatalogWhere(query: QueryListingsDto): Prisma.ListingWhereInput {
    const where: Prisma.ListingWhereInput = { status: ListingStatus.ACTIVE };

    if (query.level) where.level = query.level;
    if (query.category) where.category = query.category;
    if (query.minPriceRubles !== undefined || query.maxPriceRubles !== undefined) {
      where.price = {};
      if (query.minPriceRubles !== undefined) {
        where.price.gte = this.rublesToKopecks(query.minPriceRubles);
      }
      if (query.maxPriceRubles !== undefined) {
        where.price.lte = this.rublesToKopecks(query.maxPriceRubles);
      }
    }

    return where;
  }

  findCatalog(query: QueryListingsDto): Promise<ListingWithSeller[]> {
    return this.prisma.listing.findMany({
      where: this.buildCatalogWhere(query),
      include: { seller: { select: listingSellerSelect } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOnePublic(id: string): Promise<ListingWithSeller> {
    const listing = await this.prisma.listing.findUnique({
      where: { id },
      include: { seller: { select: listingSellerSelect } },
    });

    if (!listing || listing.status !== ListingStatus.ACTIVE) {
      throw new NotFoundException('Объявление не найдено');
    }

    return listing;
  }

  findMine(sellerId: string): Promise<ListingWithSeller[]> {
    return this.prisma.listing.findMany({
      where: { sellerId },
      include: { seller: { select: listingSellerSelect } },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findOneMine(
    id: string,
    sellerId: string,
  ): Promise<ListingWithSeller> {
    const listing = await this.prisma.listing.findUnique({
      where: { id },
      include: { seller: { select: listingSellerSelect } },
    });

    if (!listing || listing.sellerId !== sellerId) {
      throw new NotFoundException('Объявление не найдено');
    }

    return listing;
  }

  async create(sellerId: string, dto: CreateListingDto): Promise<ListingWithSeller> {
    return this.prisma.listing.create({
      data: {
        sellerId,
        title: dto.title,
        description: dto.description,
        level: dto.level,
        category: dto.category,
        price: this.rublesToKopecks(dto.priceRubles),
        coverUrl: dto.coverUrl,
        previewUrl: dto.previewUrl,
        status: ListingStatus.DRAFT,
      },
      include: { seller: { select: listingSellerSelect } },
    });
  }

  private async findOwned(id: string, sellerId: string) {
    const listing = await this.prisma.listing.findUnique({ where: { id } });
    if (!listing) throw new NotFoundException('Объявление не найдено');
    if (listing.sellerId !== sellerId) {
      throw new ForbiddenException('Нет доступа к этому объявлению');
    }
    return listing;
  }

  async update(
    id: string,
    sellerId: string,
    dto: UpdateListingDto,
  ): Promise<ListingWithSeller> {
    const owned = await this.findOwned(id, sellerId);
    if (owned.status === ListingStatus.BLOCKED) {
      throw new ForbiddenException(
        'Заблокированное объявление нельзя редактировать',
      );
    }

    const data: Prisma.ListingUpdateInput = {};
    if (dto.title !== undefined) data.title = dto.title;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.level !== undefined) data.level = dto.level;
    if (dto.category !== undefined) data.category = dto.category;
    if (dto.priceRubles !== undefined) {
      data.price = this.rublesToKopecks(dto.priceRubles);
    }
    if (dto.coverUrl !== undefined) data.coverUrl = dto.coverUrl;
    if (dto.previewUrl !== undefined) data.previewUrl = dto.previewUrl;

    return this.prisma.listing.update({
      where: { id },
      data,
      include: { seller: { select: listingSellerSelect } },
    });
  }

  async publish(id: string, sellerId: string): Promise<ListingWithSeller> {
    const listing = await this.findOwned(id, sellerId);
    if (listing.status === ListingStatus.BLOCKED) {
      throw new ForbiddenException('Объявление заблокировано администратором');
    }
    if (listing.status === ListingStatus.ACTIVE) {
      return this.prisma.listing.update({
        where: { id },
        data: {},
        include: { seller: { select: listingSellerSelect } },
      });
    }

    return this.prisma.listing.update({
      where: { id },
      data: { status: ListingStatus.ACTIVE },
      include: { seller: { select: listingSellerSelect } },
    });
  }

  async hide(id: string, sellerId: string): Promise<ListingWithSeller> {
    await this.findOwned(id, sellerId);
    return this.prisma.listing.update({
      where: { id },
      data: { status: ListingStatus.HIDDEN },
      include: { seller: { select: listingSellerSelect } },
    });
  }

  async remove(id: string, sellerId: string): Promise<void> {
    await this.findOwned(id, sellerId);
    await this.prisma.listing.delete({ where: { id } });
  }

  async block(id: string): Promise<ListingWithSeller> {
    try {
      return await this.prisma.listing.update({
        where: { id },
        data: { status: ListingStatus.BLOCKED },
        include: { seller: { select: listingSellerSelect } },
      });
    } catch {
      throw new NotFoundException('Объявление не найдено');
    }
  }
}
