import { ArrowRight, ShieldCheck, Radio, Video, Network, ClipboardCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const latestProjects = [
  {
    title: 'SalesGuard AI',
    category: 'Sales Intelligence',
    description: 'Field sales monitoring and fraud prevention for Bombay Sweets: Gemini scores Bengali shop-visit recordings against each rep\'s products, with GPS, selfie and silent-recording fraud controls and an offline-first mobile app.',
    tech: ['Gemini', 'Flask', 'React Native', 'Kotlin'],
    icon: ShieldCheck,
    color: 'from-cyan-500 to-blue-500',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
  },
  {
    title: 'Weekly Sales Meeting Audit',
    category: 'Sales Intelligence',
    description: 'Turns one team meeting recording into a performance and commitment report for every sales rep, auto-detects the audit phases covered and scores in-charge training item by item, with the exact quotes behind every finding.',
    tech: ['Gemini (Vertex AI)', 'Flask', 'pandas', 'Docker'],
    icon: ClipboardCheck,
    color: 'from-yellow-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop'
  },
  {
    title: 'Sales Workforce Assessment',
    category: 'Sales Intelligence',
    description: 'AI scoring for hiring, training and field audits: Bengali interviews, sales calls and voice notes are transcribed to English and scored against structured rubrics, every score backed by a quote.',
    tech: ['Gemini (Vertex AI)', 'GCS', 'Google Drive API', 'Flask'],
    icon: Users,
    color: 'from-teal-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop'
  },
  {
    title: 'Multilingual TV News Transcription',
    category: 'Speech AI',
    description: 'On-prem, multi-GPU speech-to-text for English and Indian languages, with cross-lingual search, real-time keyword alerts and clip extraction.',
    tech: ['NVIDIA NeMo', 'PyTorch', 'FAISS', 'PostgreSQL'],
    icon: Radio,
    color: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop'
  },
  {
    title: '"Shazam for TV Ads"',
    category: 'Audio Fingerprinting',
    description: 'Finds every airing of a commercial across recorded TV channels with sub-second timing, labelling each airing full or partial with a confidence score.',
    tech: ['librosa', 'SciPy', 'FFmpeg', 'React'],
    icon: Video,
    color: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop'
  },
  {
    title: 'Multi-Agent Department Routing',
    category: 'Agentic AI',
    description: 'CrewAI multi-agent system that routes each query to the right department\'s agent, alongside RAG chatbots for enterprise clients.',
    tech: ['CrewAI', 'GPT-4', 'LangChain', 'RAG'],
    icon: Network,
    color: 'from-orange-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop'
  }
];

const LatestProjectsSection = () => {
  return (
    <section id="latest-projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-medium mb-4">
              Latest Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Recent <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mt-4 md:mt-0"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestProjects.map((project, index) => (
            <div
              key={index}
              className="group glass rounded-2xl overflow-hidden border-glow hover:border-primary/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="text-xs text-primary-foreground px-3 py-1 rounded-full bg-primary/90">
                    {project.category}
                  </span>
                </div>
                <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                  <project.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestProjectsSection;
