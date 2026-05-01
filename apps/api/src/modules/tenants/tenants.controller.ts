import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  Version,
} from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { UpdateTenantSettingsDto } from './dto/update-tenant-settings.dto';
import { TransitionTenantDto } from './dto/transition-tenant.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { PaginationDto } from '@/common/dto/pagination.dto';
import { UserProfile, JwtPayload } from '@kairus/types';

@Controller('tenants')
@Version('1')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  // --- MASTER routes ---

  @Post()
  @Roles(UserProfile.MASTER)
  create(@Body() dto: CreateTenantDto) {
    return this.tenantsService.create(dto);
  }

  @Get()
  @Roles(UserProfile.MASTER)
  findAll(@Query() pagination: PaginationDto) {
    return this.tenantsService.findAll(pagination);
  }

  @Get(':id')
  @Roles(UserProfile.MASTER)
  findOne(@Param('id') id: string) {
    return this.tenantsService.findById(id);
  }

  @Patch(':id')
  @Roles(UserProfile.MASTER)
  update(@Param('id') id: string, @Body() dto: UpdateTenantDto) {
    return this.tenantsService.update(id, dto);
  }

  @Patch(':id/status')
  @Roles(UserProfile.MASTER)
  transition(@Param('id') id: string, @Body() dto: TransitionTenantDto) {
    return this.tenantsService.transition(id, dto.status);
  }

  // --- PARTNER_ADMIN routes ---

  @Get('me')
  @Roles(UserProfile.PARTNER_ADMIN)
  getMyTenant(@CurrentUser() user: JwtPayload) {
    return this.tenantsService.findById(user.activeTenantId!);
  }

  @Patch('me/settings')
  @Roles(UserProfile.PARTNER_ADMIN)
  updateMySettings(
    @CurrentUser() user: JwtPayload,
    @Body() dto: UpdateTenantSettingsDto,
  ) {
    return this.tenantsService.updateSettings(user.activeTenantId!, dto);
  }
}
