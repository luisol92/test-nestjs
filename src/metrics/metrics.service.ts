import { Injectable } from '@nestjs/common';
import { Metrics } from './interfaces/metrics.interfaces';

@Injectable()
export class MetricsService {
    private metrics: Metrics;

    constructor() {
        this.metrics = {
            totalRequests: 0,
            totalTasks: 0,
            completedTasks: 0,
            pendingTasks: 0,
        };
    }

    /**
     * Increment the total request count.
     */
    incrementRequestCount(): void {
        this.metrics.totalRequests++;
    }

    /**
     * Increment the task count.
     */
    incrementTaskCount(): void {
        this.metrics.totalTasks++;
    }

    /**
     * Increment the completed task count.
     */
    incrementCompletedTaskCount(): void {
        this.metrics.completedTasks++;
    }

    /**
     * Increment the pending task count.
     */
    incrementPendingTaskCount(): void {
        this.metrics.pendingTasks++;
    }

    /**
     * Get the current metrics.
     * @returns The current metrics object.
     */
    getMetrics(): Metrics {
        return this.metrics;
    }
}