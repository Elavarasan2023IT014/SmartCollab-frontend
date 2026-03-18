const DUMMY_DATA = {
  currentUser: {
    id: 'user-1',
    name: 'John Anderson',
    email: 'john.anderson@company.com',
    avatarUrl: null,
    role: 'ADMIN'
  },
  
  users: [
    { id: 'user-1', name: 'John Anderson', email: 'john.anderson@company.com', avatarUrl: null },
    { id: 'user-2', name: 'Sarah Miller', email: 'sarah.miller@company.com', avatarUrl: null },
    { id: 'user-3', name: 'Michael Chen', email: 'michael.chen@company.com', avatarUrl: null },
    { id: 'user-4', name: 'Emily Rodriguez', email: 'emily.rodriguez@company.com', avatarUrl: null },
    { id: 'user-5', name: 'David Kim', email: 'david.kim@company.com', avatarUrl: null }
  ],

  projects: [
    {
      id: 'proj-1',
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX',
      createdById: 'user-1',
      createdAt: '2024-01-15',
      members: ['user-1', 'user-2', 'user-3']
    },
    {
      id: 'proj-2',
      name: 'Mobile App Development',
      description: 'Native mobile application for iOS and Android platforms',
      createdById: 'user-1',
      createdAt: '2024-02-01',
      members: ['user-1', 'user-3', 'user-4', 'user-5']
    },
    {
      id: 'proj-3',
      name: 'Marketing Campaign Q1',
      description: 'Q1 2024 marketing strategy and execution',
      createdById: 'user-2',
      createdAt: '2024-01-20',
      members: ['user-2', 'user-4']
    }
  ],

  boards: {
    'proj-1': [
      {
        id: 'board-1',
        name: 'Main Board',
        projectId: 'proj-1',
        lists: [
          {
            id: 'list-1',
            name: 'To Do',
            position: 0,
            tasks: [
              {
                id: 'task-1',
                title: 'Design Homepage Mockup',
                description: 'Create high-fidelity mockups for new homepage',
                status: 'TODO',
                priority: 'HIGH',
                dueDate: '2024-12-28',
                assignedToId: 'user-2'
              },
              {
                id: 'task-2',
                title: 'Research Competitor Websites',
                description: 'Analyze top 10 competitor websites for inspiration',
                status: 'TODO',
                priority: 'MEDIUM',
                dueDate: '2024-12-25',
                assignedToId: 'user-3'
              }
            ]
          },
          {
            id: 'list-2',
            name: 'In Progress',
            position: 1,
            tasks: [
              {
                id: 'task-3',
                title: 'Develop Navigation Component',
                description: 'Build responsive navigation with mobile menu',
                status: 'IN_PROGRESS',
                priority: 'HIGH',
                dueDate: '2024-12-24',
                assignedToId: 'user-1'
              },
              {
                id: 'task-4',
                title: 'Write Content for About Page',
                description: 'Draft compelling copy for about us section',
                status: 'IN_PROGRESS',
                priority: 'MEDIUM',
                dueDate: '2024-12-26',
                assignedToId: 'user-2'
              }
            ]
          },
          {
            id: 'list-3',
            name: 'Done',
            position: 2,
            tasks: [
              {
                id: 'task-5',
                title: 'Setup Project Repository',
                description: 'Initialize Git repo and setup CI/CD pipeline',
                status: 'DONE',
                priority: 'HIGH',
                dueDate: '2024-12-20',
                assignedToId: 'user-1'
              },
              {
                id: 'task-6',
                title: 'Choose Color Palette',
                description: 'Finalize brand colors and design system',
                status: 'DONE',
                priority: 'LOW',
                dueDate: '2024-12-18',
                assignedToId: 'user-2'
              }
            ]
          }
        ]
      }
    ],
    'proj-2': [
      {
        id: 'board-2',
        name: 'Sprint 1',
        projectId: 'proj-2',
        lists: [
          {
            id: 'list-4',
            name: 'Backlog',
            position: 0,
            tasks: [
              {
                id: 'task-7',
                title: 'User Authentication Flow',
                description: 'Implement login, signup, and password reset',
                status: 'TODO',
                priority: 'HIGH',
                dueDate: '2024-12-30',
                assignedToId: 'user-3'
              }
            ]
          },
          {
            id: 'list-5',
            name: 'Development',
            position: 1,
            tasks: [
              {
                id: 'task-8',
                title: 'Setup React Native Project',
                description: 'Initialize RN project with necessary dependencies',
                status: 'IN_PROGRESS',
                priority: 'HIGH',
                dueDate: '2024-12-23',
                assignedToId: 'user-4'
              }
            ]
          },
          {
            id: 'list-6',
            name: 'Testing',
            position: 2,
            tasks: []
          }
        ]
      }
    ]
  },

  notifications: [
    {
      id: 'notif-1',
      type: 'TASK_ASSIGNED',
      title: 'New Task Assigned',
      message: 'You have been assigned to "Design Homepage Mockup"',
      isRead: false,
      createdAt: '2024-12-22T10:30:00'
    },
    {
      id: 'notif-2',
      type: 'DEADLINE_APPROACHING',
      title: 'Deadline Approaching',
      message: 'Task "Develop Navigation Component" is due in 2 days',
      isRead: false,
      createdAt: '2024-12-22T09:15:00'
    },
    {
      id: 'notif-3',
      type: 'MESSAGE_RECEIVED',
      title: 'New Message',
      message: 'Sarah Miller sent a message in Website Redesign',
      isRead: true,
      createdAt: '2024-12-21T16:45:00'
    }
  ],

  messages: {
    'proj-1': [
      {
        id: 'msg-1',
        userId: 'user-2',
        text: 'Hey team! Just finished the mockup for the homepage. Would love to get your feedback!',
        createdAt: '2024-12-22T14:30:00'
      },
      {
        id: 'msg-2',
        userId: 'user-1',
        text: 'Looks great Sarah! The color scheme really pops. Maybe we can adjust the spacing on mobile?',
        createdAt: '2024-12-22T14:35:00'
      },
      {
        id: 'msg-3',
        userId: 'user-3',
        text: 'Agreed! I can help with the responsive adjustments if needed.',
        createdAt: '2024-12-22T14:40:00'
      },
      {
        id: 'msg-4',
        userId: 'user-2',
        text: 'That would be awesome Michael! Let\'s sync up tomorrow morning.',
        createdAt: '2024-12-22T14:42:00'
      }
    ],
    'proj-2': [
      {
        id: 'msg-5',
        userId: 'user-4',
        text: 'Starting work on the React Native setup today. Should have the base structure ready by EOD.',
        createdAt: '2024-12-22T09:00:00'
      },
      {
        id: 'msg-6',
        userId: 'user-1',
        text: 'Perfect! Make sure to include the navigation library we discussed.',
        createdAt: '2024-12-22T09:15:00'
      }
    ]
  }
};

export default DUMMY_DATA;