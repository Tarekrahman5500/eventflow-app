import { Injectable } from '@nestjs/common';
import { SERVICES, SERVICES_PORT } from '@app/common';

@Injectable()
export class AppService {
  getData(): { message: string } {
    return {
      message: `${SERVICES.API_GATEWAY} is running on port ${SERVICES_PORT.API_GATEWAY}`,
    };
  }
}
