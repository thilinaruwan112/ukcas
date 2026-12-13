import type { Institute, BlogPost, Event, Certificate, AdminUser, Student } from './types';

export const mockInstitutes: Institute[] = [
  {
    id: '1',
    name: 'Global Tech University',
    logoUrl: 'https://placehold.co/100x100.png',
    country: 'United Kingdom',
    description: 'A leading institution in technology and engineering education.',
    courses: ['Computer Science', 'Data Analytics', 'AI & Machine Learning'],
    status: 'Accredited',
    balance: 150,
  },
  {
    id: '2',
    name: 'London School of Business',
    logoUrl: 'https://placehold.co/100x100.png',
    country: 'United Kingdom',
    description: 'Premier business school offering MBA and finance programs.',
    courses: ['MBA', 'Finance', 'International Business'],
    status: 'Accredited',
    balance: 250,
  },
  {
    id: '3',
    name: 'Cambridge Arts College',
    logoUrl: 'https://placehold.co/100x100.png',
    country: 'United Kingdom',
    description: 'Renowned for its vibrant arts and humanities programs.',
    courses: ['Fine Arts', 'History of Art', 'Modern Languages'],
    status: 'Accredited',
    balance: 85,
  },
  {
    id: '4',
    name: 'European Engineering Institute',
    logoUrl: 'https://placehold.co/100x100.png',
    country: 'Germany',
    description: 'A top-ranked institute for mechanical and electrical engineering.',
    courses: ['Mechanical Engineering', 'Electrical Engineering', 'Robotics'],
    status: 'Accredited',
    balance: 5,
  },
];

export const mockBlogPosts: BlogPost[] = [
  {
    slug: 'the-future-of-accreditation',
    title: 'What UKCAS Institutional Accreditation Covers',
    author: 'UKCAS Team',
    date: '2024-07-15',
    imageUrl: 'https://images.unsplash.com/photo-1649860771747-ee7be7afa585?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxlZHVjYXRpb24lMjBsZWFybmluZ3xlbnwwfHx8fDE3NTM2OTI3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    excerpt: 'An overview of the assessment areas reviewed under the UKCAS private quality assurance framework.',
    content: '<p>UKCAS Institutional Accreditation is a private assessment scheme. Institutions are reviewed on governance, curriculum, teaching and learning, staff and resources, student support, assessment and quality improvement.</p><p>UKCAS accreditation does not constitute government accreditation, statutory approval or recognition by a national qualifications regulator.</p>',
  },
  {
    slug: 'why-choose-ukcas',
    title: 'How UKCAS Supports Partner Institutions',
    author: 'UKCAS Team',
    date: '2024-06-28',
    imageUrl: 'https://images.unsplash.com/photo-1599081595468-de614fc93694?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBsZWFybmluZ3xlbnwwfHx8fDE3NTM2OTI3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    excerpt: 'A UKCAS accreditation is more than a badge; it\'s a commitment to structured quality assurance and continuous improvement.',
    content: '<p>UKCAS works with partner institutions through structured assessment, feedback and continuous improvement, alongside certification and online certificate verification services.</p><p>UKCAS accreditation reflects assessment against the UKCAS private quality assurance framework only.</p>',
  },
];

export const mockEvents: Event[] = [
  {
    slug: 'global-education-summit-2024',
    title: 'Global Education Summit 2024',
    date: '2024-11-05',
    location: 'London, UK',
    imageUrl: 'https://images.unsplash.com/photo-1651608671506-4d57dfd57ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb25mZXJlbmNlJTIwZWR1Y2F0aW9ufGVufDB8fHx8MTc1Mzc4NTk4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'A discussion event on educational quality and institutional collaboration.',
  },
  {
    slug: 'accreditation-standards-workshop',
    title: 'Workshop on the UKCAS Quality Framework',
    date: '2024-09-20',
    location: 'Online',
    imageUrl: 'https://images.unsplash.com/photo-1651608671506-4d57dfd57ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb25mZXJlbmNlJTIwZWR1Y2F0aW9ufGVufDB8fHx8MTc1Mzc4NTk4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'A virtual workshop for partner institutions on the UKCAS private quality assurance framework.',
  },
];

export const mockCertificates: Certificate[] = [
    { 
        id: 'UKCAS-12345678', 
        studentName: 'Alice Johnson', 
        courseName: 'Data Analytics', 
        issueDate: '2024-07-21', 
        instituteId: '1',
        status: 'Approved'
    },
    { 
        id: 'UKCAS-87654321', 
        studentName: 'Bob Williams', 
        courseName: 'MBA', 
        issueDate: '2024-06-15', 
        instituteId: '2',
        status: 'Approved'
    },
    { 
        id: 'UKCAS-11223344', 
        studentName: 'Charlie Brown', 
        courseName: 'Fine Arts', 
        issueDate: '2024-05-30', 
        instituteId: '3' ,
        status: 'Approved'
    },
    { 
        id: 'UKCAS-99887766', 
        studentName: 'Diana Prince', 
        courseName: 'Mechanical Engineering', 
        issueDate: '2024-08-01', 
        instituteId: '4',
        status: 'Approved'
    },
     { 
        id: 'UKCAS-23456789', 
        studentName: 'Eve Adams', 
        courseName: 'Computer Science', 
        issueDate: '2024-08-05', 
        instituteId: '1' ,
        status: 'Pending'
    },
    { 
        id: 'UKCAS-34567890', 
        studentName: 'Frank White', 
        courseName: 'International Business', 
        issueDate: '2024-08-02', 
        instituteId: '2',
        status: 'Pending'
    }
];

export const mockAdminUsers: AdminUser[] = [
    {
        id: '1',
        instituteName: 'Global Tech University',
        instituteAddress: 'London, UK',
        registeredDate: '2024-07-20T09:00:00.000Z',
        email: 'contact@globaltech.edu',
        password: 'password123',
        balance: 150
    },
    {
        id: '2',
        instituteName: 'London School of Business',
        instituteAddress: 'London, UK',
        registeredDate: '2024-07-18T10:00:00.000Z',
        email: 'info@lsb.ac.uk',
        password: 'password123',
        balance: 250
    },
    {
        id: '3',
        instituteName: 'Cambridge Arts College',
        instituteAddress: 'Cambridge, UK',
        registeredDate: '2024-07-15T11:00:00.000Z',
        email: 'admissions@cambridgearts.ac.uk',
        password: 'password123',
        balance: 85
    },
];

export const mockStudents: Student[] = [
    { id: '1', name: 'Amelia Johnson', course: 'Computer Science', joinedDate: '2023-09-01' },
    { id: '2', name: 'Benjamin Carter', course: 'Data Analytics', joinedDate: '2023-09-01' },
    { id: '3', name: 'Charlotte Davis', course: 'AI & Machine Learning', joinedDate: '2023-09-01' },
    { id: '4', name: 'Daniel Evans', course: 'Computer Science', joinedDate: '2023-09-01' },
    { id: '5', name: 'Emily Garcia', course: 'Data Analytics', joinedDate: '2022-09-01' },
    { id: '6', name: 'Franklin Harris', course: 'AI & Machine Learning', joinedDate: '2022-09-01' },
    { id: '7',name: 'Grace Taylor', course: 'Data Science', joinedDate: '2024-01-15' },
    { id: '8', name: 'Henry Wilson', course: 'Cybersecurity', joinedDate: '2024-01-15' },
    { id: '9', name: 'Isabella Martinez', course: 'Software Engineering', joinedDate: '2024-01-15' },
    { id: '10', name: 'Jack Anderson', course: 'Cloud Computing', joinedDate: '2024-01-15' },
    { id: '11', name: 'Katherine Thomas', course: 'DevOps', joinedDate: '2024-01-15' },
    { id: '12', name: 'Liam Hernandez', course: 'Blockchain', joinedDate: '2024-01-15' }
];
