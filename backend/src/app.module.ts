import { Controller, Get, Header, Module, ServiceUnavailableException } from "@nestjs/common";
import { DatabaseService, InfrastructureModule, RedisService } from "./infrastructure.module";

@Controller("health")
class HealthController {
  constructor(private readonly database: DatabaseService, private readonly redis: RedisService) {}
  @Get()
  @Header("Cache-Control", "no-store")
  live() { return { status: "ok", service: "goldcitizens-backend" }; }

  @Get("ready")
  @Header("Cache-Control", "no-store")
  async ready() {
    const [database, redis] = await Promise.all([this.database.healthy(), this.redis.healthy()]);
    const result = { status: database && redis ? "ok" : "unavailable", checks: { database, redis } };
    if (!database || !redis) throw new ServiceUnavailableException(result);
    return result;
  }
}

@Module({ imports: [InfrastructureModule], controllers: [HealthController] })
export class AppModule {}
