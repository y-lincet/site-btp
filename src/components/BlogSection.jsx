import { useState } from "react";
import { HiX } from "react-icons/hi";
import CustomButton from "./CustomButton";
import HeadContainer from "./HeadContainer";

import blog1 from "../assets/blog-1.jpg";
import blog2 from "../assets/blog-2.jpg";
import blog3 from "../assets/blog-3.jpg";
import blog4 from "../assets/blog-4.jpg";

const blogs = [
  {
    image: blog1,
    category: "Innovation",
    date: "12 Mars 2025",
    readTime: "5 min",
    title: "Les innovations qui révolutionnent le secteur du BTP",
    description:
      "BIM, impression 3D béton et capteurs connectés : tour d'horizon des technologies qui transforment les chantiers modernes.",
    content:
      "La digitalisation du BTP s'accélère. Grâce à la modélisation BIM, les équipes anticipent les erreurs avant même le premier coup de pelle. Les bétons bas carbone et le suivi de chantier par drone permettent également de réduire les délais tout en renforçant la sécurité sur le terrain.",
  },
  {
    image: blog2,
    category: "Durabilité",
    date: "5 Mars 2025",
    readTime: "7 min",
    title: "Comment rendre vos constructions plus durables",
    description:
      "Matériaux biosourcés, isolation thermique optimisée et gestion des déchets : les clés d'un bâtiment plus respectueux de l'environnement.",
    content:
      "Construire durable commence dès la phase de conception. Le choix de matériaux locaux à faible empreinte carbone, couplé à une orientation intelligente du bâtiment et à une gestion rigoureuse des déchets de chantier, permet de réduire significativement la consommation énergétique sur le long terme.",
  },
  {
    image: blog3,
    category: "Conseils",
    date: "28 Fév 2025",
    readTime: "4 min",
    title: "Pourquoi investir dans des matériaux haut de gamme ?",
    description:
      "Du gros œuvre aux finitions, découvrez pourquoi la qualité des matériaux est un investissement rentable sur toute la durée de vie du bâtiment.",
    content:
      "Opter pour des matériaux certifiés et durables représente un léger surcoût initial, mais limite drastiquement les frais d'entretien et de réparation. C'est aussi la meilleure garantie pour préserver la valeur patrimoniale d'un bien immobilier.",
  },
  {
    image: blog4,
    category: "Gestion",
    date: "15 Fév 2025",
    readTime: "6 min",
    title: "Bien gérer un chantier de A à Z",
    description:
      "Planification, coordination des corps de métier et contrôle qualité : les bonnes pratiques pour livrer dans les délais et le budget.",
    content:
      "La réussite d'un chantier repose sur une préparation minutieuse : calendrier réaliste, approvisionnement anticipé et points réguliers entre le maître d'œuvre et les équipes. Une communication fluide évite les blocages et assure une livraison conforme aux attentes.",
  },
];

const categoryColors = {
  Innovation: "bg-blue-100 text-blue-600",
  Durabilité: "bg-emerald-100 text-emerald-600",
  Conseils: "bg-amber-100 text-amber-700",
  Gestion: "bg-violet-100 text-violet-600",
};

const BlogSection = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const scrollToContact = () => {
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="blog" className="px-6 md:px-16 py-24 bg-gray-50">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div>
          <HeadContainer text="Nos actualités" />
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-gray-900 leading-tight">
            Découvrez nos dernières <span className="text-blue-500">actualités</span>
          </h2>
        </div>
        <p className="text-gray-500 max-w-sm border-l-2 border-blue-400 pl-4 text-sm leading-relaxed">
          Expertise, conseils techniques et veille sectorielle pour les professionnels du BTP.
        </p>
      </div>

      {/* Grille d'articles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {blogs.map((blog, index) => (
          <article
            key={index}
            className="group bg-white rounded-[0.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="overflow-hidden h-48 shrink-0">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-5 flex flex-col flex-1 gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${categoryColors[blog.category]}`}
                >
                  {blog.category}
                </span>
                <span className="text-gray-400 text-xs">{blog.readTime} de lecture</span>
              </div>

              <h3 className="font-bold text-gray-800 text-base leading-snug group-hover:text-blue-500 transition-colors line-clamp-2">
                {blog.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1">
                {blog.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
                <span className="text-gray-400 text-xs">{blog.date}</span>
                <button
                  type="button"
                  onClick={() => setSelectedBlog(blog)}
                  className="text-blue-500 text-xs font-semibold hover:underline transition-colors cursor-pointer"
                >
                  Lire la suite →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <CustomButton text="Discuter de votre projet" onClick={scrollToContact} />
      </div>

      {/* Modale de lecture d'article */}
      {selectedBlog && (
        <div
          className="fixed inset-0 z-50 bg-gray-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
                aria-label="Fermer l'article"
                className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow cursor-pointer"
              >
                <HiX className="size-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span
                  className={`font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${categoryColors[selectedBlog.category]}`}
                >
                  {selectedBlog.category}
                </span>
                <span>{selectedBlog.date}</span>
                <span>• {selectedBlog.readTime} de lecture</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">{selectedBlog.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{selectedBlog.content}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogSection;