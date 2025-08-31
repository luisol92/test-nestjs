import { Module } from '@nestjs/common';
import { MetricsService } from './metrics.service';

function checkProviders(providers: any[]) {
  providers.forEach((p) => {
    if (!p) {
      console.error('❌ Provider indefinido en AppModule:', p);
    } else {
      console.log('✅ Provider cargado en AppModule:', p.name || p);
    }
  });
}
const providersList = [MetricsService];
checkProviders(providersList);

@Module({
  providers: [MetricsService],
  exports: [MetricsService],
})
export class MetricsModule {}