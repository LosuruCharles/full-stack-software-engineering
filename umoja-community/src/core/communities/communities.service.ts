import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  // In-memory storage: wiped on every server restart
  private readonly communities: Community[] = [];

  async findAll(search?: string): Promise<Community[]> {
    const term = search?.trim().toLowerCase();
    if (!term) return this.communities;
    return this.communities.filter((c) => c.name.toLowerCase().includes(term));
  }

  async findOne(id: string): Promise<Community> {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  async create(dto: CreateCommunityDto): Promise<Community> {
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}