import { Component, HostListener, signal } from '@angular/core';

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  skills: string[];
}

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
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

  experiences: ExperienceItem[] = [
    {
      role: 'Flutter Developer',
      organization: 'OTOKHI Company',
      period: 'Present',
      type: 'Full-time',
      description:
        'Developing and maintaining cross-platform iOS and Android applications using Flutter and GetX, building responsive UI components, and integrating backend APIs.',
      skills: ['Flutter', 'Dart', 'GetX', 'iOS', 'Android', 'REST API'],
    },
    {
      role: 'Web Developer Intern',
      organization: 'Ministry of Interior Cambodia',
      period: '4 Months',
      type: 'Internship',
      description:
        'Developed and maintained responsive Angular web apps with reusable UI components and RESTful API integrations, improving performance through Agile testing and code reviews.',
      skills: ['Angular', 'Tailwind CSS', 'REST API'],
    },
    {
      role: 'Full-Stack Web Developer',
      organization: 'Freelance & Personal Projects',
      period: 'Ongoing',
      type: 'Projects',
      description:
        'Designed and built custom web applications including Inventory Management Systems, POS Systems, E-commerce platforms, real-time chat apps, and Telegram Mini Apps.',
      skills: ['Angular', 'React', 'Next.js', 'NestJS', 'Express.js', 'Python Flask', 'ASP.NET Core'],
    },
    {
      role: 'DevOps & Cloud Deployment',
      organization: 'Self-Hosted & Production Projects',
      period: 'Ongoing',
      type: 'DevOps',
      description:
        'Deployed and managed production web applications on AWS EC2 with Ubuntu, configuring Route 53 DNS, Nginx reverse proxy, and SSL certificates for secure HTTPS delivery.',
      skills: ['AWS EC2', 'Ubuntu', 'Route 53', 'Nginx Reverse Proxy', 'SSL'],
    },
    {
      role: 'Roblox Game & Developer Tools Creator',
      organization: 'Independent / Personal Projects',
      period: 'Ongoing',
      type: 'Game Dev',
      description:
        'Designed and built custom games and developer tools on Roblox, focusing on interactive gameplay mechanics, scripting, and workflow automation.',
      skills: ['Roblox Studio', 'Luau', 'Game Development', 'Developer Tools'],
    },
    {
      role: 'Management Information Systems (MIS)',
      organization: 'SETEC Institute',
      period: 'Final Year',
      type: 'Education',
      description:
        'Pursuing a bachelor’s degree focused on software development, database management, full-stack web architecture, and mobile application development.',
      skills: [
        'Full-Stack Development',
        'Flutter Development',
        'Backend Development',
        'System Analysis',
        'Database Design',
        'UX/UI Designer',
      ],
    },
  ];
}
