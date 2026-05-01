import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { FastifyRequest, FastifyReply } from 'fastify';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: FastifyRequest, _res: FastifyReply, next: () => void) {
    const host = req.hostname;

    if (!host) {
      throw new UnauthorizedException('Tenant could not be resolved');
    }

    // Subdomain extraction: parceiro1.kairus.com.br → parceiro1
    const parts = host.split('.');
    const slug = parts.length >= 3 ? parts[0] : null;

    (req as FastifyRequest & { tenantSlug?: string | null }).tenantSlug = slug;

    next();
  }
}
