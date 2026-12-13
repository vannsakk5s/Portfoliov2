import { Component, HostListener, signal } from '@angular/core';
import { ProjectCard } from '../project-card/project-card';

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  demoLink: string;
  githubLink: string;
}

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  showAllMobile = signal(false);

  showMore() {
    this.showAllMobile.set(true);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    if (typeof window !== 'undefined' && this.showAllMobile() && window.scrollY <= 120) {
      this.showAllMobile.set(false);
    }
  }

  projects: ProjectItem[] = [
    {
      title: 'Mayura Music',
      description:
        'An ad-free music streaming web application built for seamless listening with a clean, distraction-free interface.',
      tags: ['Python Flask', 'DevOps', 'AWS'],
      demoLink: 'https://mayura.codebyme.cyou',
      githubLink: 'https://github.com/vannsakk5s/NoAds_Music.git',
    },
    {
      title: 'E-commerce Platform',
      description:
        '2nd year final project Angular at SECTEC Institute. For this project, I used frontend Angular, make api by https://mockapi.io.',
      tags: ['Angular', 'MockAPI', 'Tailwind CSS'],
      demoLink: 'https://starshopppp-xeku.vercel.app',
      githubLink: 'https://github.com/vannsakk5s/Starshopppp.git',
    },
    {
      title: '9 Perfume Mini App',
      description:
        '9 Perfume Mini App is a Telegram Mini App with real-time notification system. I built it for sell perfume in cambodia (KH). ',
      tags: ['HTML', 'Tailwind CSS', 'Node.js'],
      demoLink: 'https://t.me/Miniapp9Perfume_bot',
      githubLink: 'https://github.com/vannsakk5s/9Perfume.git',
    },
    {
      title: 'Chat Real-time',
      description:
        'Chat Real-time Fixed the repetitive chat Web application phrasing to flow more naturally and sound like a polished product.',
      tags: ['Angular', 'Node.js', 'Socket.io'],
      demoLink: 'https://sms-group-396k.vercel.app',
      githubLink: 'https://github.com/vannsakk5s/Sms_group.git',
    },
    {
      title: 'Inventory - JDM',
      description:
        'Developed a full-stack Inventory Management System for managing products, stock, suppliers, report, dashboard, and sales.',
      tags: ['Next.js', 'React', 'Tailwind CSS'],
      demoLink: '',
      githubLink: 'https://github.com/vannsakk5s/Inventory-JDM.git',
    },
    {
      title: 'Project Mini Jira',
      description:
        'Jira-inspired project management system using Python Flask and integrated a relational database for data storage.',
      tags: ['Python Flask', 'Docker'],
      demoLink: '',
      githubLink: 'https://github.com/vannsakk5s/Project-Mini-Jira-.git',
    },
    {
      title: 'Web Push Notification',
      description:
        'Developed a secure web push notification system using ASP.NET Core and RESTful APIs.',
      tags: ['ASP.NET Core', 'HTML'],
      demoLink: '',
      githubLink: 'https://github.com/vannsakk5s/WebPushAPI.git',
    },
    {
      title: 'OTP Authentication System',
      description: 'Built a secure OTP authentication system using Express.js.',
      tags: ['Express.js', 'React'],
      demoLink: '',
      githubLink: 'https://github.com/vannsakk5s/OTP-with-PlasGate.git',
    },
    {
      title: 'Python Flask REST API',
      description:
        'Developed a RESTful API using Python Flask with authentication, CRUD operations, and Docker deployment.',
      tags: ['Python Flask', 'Docker', 'REST API'],
      demoLink: '',
      githubLink: 'https://github.com/vannsakk5s/Python_FlaskAPI.git',
    },
  ];
}
