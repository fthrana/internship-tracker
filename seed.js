require('dotenv').config();
const mongoose = require('mongoose');
const Company = require('./models/Company');
const Skill = require('./models/Skill');
const Internship = require('./models/Internship');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('Connected, seeding...');

  await Company.deleteMany();
  await Skill.deleteMany();
  await Internship.deleteMany();

  const companies = await Company.insertMany([
    { name: 'Google', industry: 'Tech', website: 'https://google.com', location: 'Bangalore' },
    { name: 'Infosys', industry: 'IT Services', website: 'https://infosys.com', location: 'Mysore' },
    { name: 'Zoho', industry: 'SaaS', website: 'https://zoho.com', location: 'Chennai' }
  ]);

  const skills = await Skill.insertMany([
    { name: 'Python', category: 'Programming' },
    { name: 'JavaScript', category: 'Programming' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'React', category: 'Frontend' },
    { name: 'Machine Learning', category: 'AI' }
  ]);

  await Internship.insertMany([
    { title: 'Software Engineering Intern', company: companies[0]._id,
      description: 'Work on Google Cloud products.', location: 'Bangalore',
      duration: '3 months', stipend: '₹50,000/month',
      deadline: new Date('2025-06-30'), skills: [skills[0]._id, skills[1]._id] },
    { title: 'Web Developer Intern', company: companies[1]._id,
      description: 'Build web apps for enterprise clients.', location: 'Mysore',
      duration: '6 months', stipend: '₹15,000/month',
      deadline: new Date('2025-07-15'), skills: [skills[1]._id, skills[3]._id] },
    { title: 'ML Research Intern', company: companies[2]._id,
      description: 'Research on AI-based products.', location: 'Chennai',
      duration: '4 months', stipend: '₹25,000/month',
      deadline: new Date('2025-08-01'), skills: [skills[0]._id, skills[4]._id] }
  ]);

  console.log('✅ Seeded successfully!');
  mongoose.disconnect();
});