import { Component } from '@angular/core';

export type TaskStatus = 'DONE' | 'RUNNING' | 'REVIEW' | 'SEARCHING' | 'PLANNING';

export interface MarqueeTask {
  status: TaskStatus;
  title: string;
  meta: string;
}

@Component({
  selector: 'app-activity-marquee',
  imports: [],
  templateUrl: './activity-marquee.html',
  styleUrl: './activity-marquee.css',
})
export class ActivityMarquee {
  rows: MarqueeTask[][] = [
    [
      { status: 'RUNNING', title: 'Configure Nginx reverse proxy', meta: 'AWS EC2 · Ubuntu' },
      { status: 'REVIEW', title: 'Tune cache headers', meta: 'Python Flask · SSL' },
      { status: 'DONE', title: 'Deploy Mayura Music', meta: 'Route 53 · AWS' },
      { status: 'PLANNING', title: 'Offline playlist sync', meta: 'Flutter · GetX' },
      { status: 'DONE', title: 'Renew TLS certificates', meta: 'Certbot · Nginx' },
    ],
    [
      { status: 'DONE', title: 'Retry webhook delivery', meta: 'Node.js · REST API' },
      { status: 'SEARCHING', title: 'Trace slow query', meta: 'PostgreSQL · Prisma' },
      { status: 'REVIEW', title: 'Audit log export', meta: 'NestJS · Docker' },
      { status: 'DONE', title: 'Fix KHQR callback', meta: 'Telegram Mini App' },
      { status: 'RUNNING', title: 'Build iOS release archive', meta: 'Flutter · Xcode' },
    ],
    [
      { status: 'DONE', title: 'Split GetX controllers', meta: 'Flutter · Dart' },
      { status: 'DONE', title: 'Integrate RESTful APIs', meta: 'Angular · Tailwind' },
      { status: 'RUNNING', title: 'Android release signing', meta: 'Flutter · Gradle' },
      { status: 'REVIEW', title: 'Optimize inventory reports', meta: 'Next.js · React' },
      { status: 'SEARCHING', title: 'Profile frame latency', meta: 'Roblox · Luau' },
    ],
    [
      { status: 'PLANNING', title: 'Design role permissions', meta: 'ASP.NET Core · API' },
      { status: 'DONE', title: 'Typecheck admin pages', meta: 'Angular · TypeScript' },
      { status: 'RUNNING', title: 'Build studio plugin tools', meta: 'Roblox · DevTools' },
      { status: 'DONE', title: 'Socket.io presence sync', meta: 'Node.js · Real-time' },
      { status: 'REVIEW', title: 'OTP rate limiter', meta: 'Express.js · Auth' },
    ],
  ];

  getBadgeClass(status: TaskStatus): string {
    switch (status) {
      case 'DONE':
        return 'bg-amber-100/90 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300';
      case 'RUNNING':
        return 'bg-blue-100/90 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300';
      case 'REVIEW':
        return 'bg-purple-100/90 text-purple-700 dark:bg-purple-950/80 dark:text-purple-300';
      case 'SEARCHING':
        return 'bg-emerald-100/90 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300';
      case 'PLANNING':
        return 'bg-orange-100/90 text-orange-700 dark:bg-orange-950/80 dark:text-orange-300';
    }
  }
}
