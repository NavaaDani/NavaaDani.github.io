const MOCK_PETS = [
  {
    id: "pet-1",
    name: "Rocky",
    type: "dog",
    breed: "Golden Retriever",
    age: 3,
    weight: 32.5,
    photo: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400",
    weightHistory: [
      { date: "2026-01-10", weight: 30.2 },
      { date: "2026-02-12", weight: 31.0 },
      { date: "2026-03-15", weight: 31.8 },
      { date: "2026-04-18", weight: 32.1 },
      { date: "2026-05-20", weight: 32.5 }
    ],
    vaccines: [
      { id: "vac-1", name: "Rabia", date: "2026-01-15", status: "completed" },
      { id: "vac-2", name: "Polivalente Sextuple", date: "2026-03-22", status: "completed" },
      { id: "vac-3", name: "Traqueobronquitis", date: "2026-08-10", status: "pending" }
    ],
    deworming: [
      { id: "dew-1", name: "Bravecto (Antipulgas)", date: "2026-04-01", status: "completed" },
      { id: "dew-2", name: "Drontal Plus", date: "2026-05-15", status: "completed" },
      { id: "dew-3", name: "Siguiente Desparasitación", date: "2026-08-15", status: "pending" }
    ],
    consultations: [
      { id: "con-1", date: "2026-03-22", vet: "Dra. Sofía Mendoza", reason: "Chequeo anual y vacuna sextuple", notes: "Todo perfecto. Mantener dieta actual y ejercicio diario." }
    ],
    appointments: [
      { id: "app-1", title: "Control de peso y vacunas", date: "2026-08-10", time: "10:30", vet: "Dra. Sofía Mendoza" }
    ],
    reminders: [
      { id: "rem-1", title: "Dar croquetas mañana", time: "08:00", completed: false, category: "feeding" },
      { id: "rem-2", title: "Paseo de la tarde", time: "17:00", completed: false, category: "walking" },
      { id: "rem-3", title: "Dar pastilla antiparasitaria", time: "20:00", completed: false, category: "medication" }
    ],
    notes: [
      { id: "note-1", date: "2026-05-25", text: "Le encanta correr tras el disco en el parque de la esquina. Dormitó bastante después del paseo." }
    ]
  },
  {
    id: "pet-2",
    name: "Luna",
    type: "cat",
    breed: "Siamés",
    age: 2,
    weight: 4.2,
    photo: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400",
    weightHistory: [
      { date: "2026-02-05", weight: 3.9 },
      { date: "2026-03-08", weight: 4.0 },
      { date: "2026-04-12", weight: 4.1 },
      { date: "2026-05-18", weight: 4.2 }
    ],
    vaccines: [
      { id: "vac-4", name: "Triple Felina", date: "2026-02-10", status: "completed" },
      { id: "vac-5", name: "Leucemia Felina", date: "2026-04-15", status: "completed" }
    ],
    deworming: [
      { id: "dew-4", name: "Broadline Felinos", date: "2026-03-05", status: "completed" }
    ],
    consultations: [
      { id: "con-2", date: "2026-02-10", vet: "Dr. Carlos Rojas", reason: "Vacuna y chequeo de oídos", notes: "Ligeramente sucios los oídos, se le limpiaron. Recetado gotas limpiadoras." }
    ],
    appointments: [],
    reminders: [
      { id: "rem-4", title: "Lavar arenero", time: "09:00", completed: false, category: "bath" },
      { id: "rem-5", title: "Comida húmeda", time: "19:00", completed: false, category: "feeding" }
    ],
    notes: []
  }
];

const MOCK_POSTS = [
  {
    id: "post-1",
    petName: "Coco",
    breed: "Pug",
    avatar: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=150",
    photoUrl: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=600",
    caption: "Estrenando mi nuevo suéter verde para el frío 🐾 ¡Díganme si no me veo guapísimo! 😎",
    likes: 124,
    likedByUser: false,
    comments: [
      { user: "Rocky_Golden", text: "¡Te ves increíble amigo! ¿De dónde es?" },
      { user: "Luna_Siames", text: "Muy elegante coco ✨" }
    ],
    timestamp: "Hace 2 horas"
  },
  {
    id: "post-2",
    petName: "Bella",
    breed: "Border Collie",
    avatar: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=150",
    photoUrl: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=600",
    caption: "Día de entrenamiento en el parque. ¡Por fin logré atrapar el frisbee en el aire! 🥏🐶💨",
    likes: 312,
    likedByUser: false,
    comments: [
      { user: "Toby_Malinois", text: "¡Qué gran salto, Bella! A ver cuándo entrenamos juntos." }
    ],
    timestamp: "Hace 4 horas"
  },
  {
    id: "post-3",
    petName: "Simba",
    breed: "Maine Coon",
    avatar: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=150",
    photoUrl: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600",
    caption: "El rey de la casa tomando su siesta diaria de 18 horas. Por favor, no molestar a la realeza. 👑💤",
    likes: 198,
    likedByUser: false,
    comments: [
      { user: "Mimi_Gatita", text: "Es una vida difícil la que llevamos los gatos 😂" }
    ],
    timestamp: "Hace 6 horas"
  }
];

const MOCK_REELS = [
  {
    id: "reel-1",
    petName: "Milo & Max",
    avatar: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=150",
    videoUrl: "https://videos.pexels.com/video-files/3900820/3900820-hd_1080_1920_30fps.mp4",
    caption: "¡Cachorritos Golden jugando en el patio! La pura felicidad de la mañana 🐾❤️ #cachorro #goldenretriever #felicidad",
    likes: 1845,
    likedByUser: false,
    commentsCount: 92,
    category: "puppy"
  },
  {
    id: "reel-2",
    petName: "Zeus",
    avatar: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=150",
    videoUrl: "https://videos.pexels.com/video-files/5851457/5851457-hd_1080_1920_25fps.mp4",
    caption: "¡A correr se ha dicho! Nada supera un buen sprint en el parque. ¡Actitud de miércoles! 🐕💨 #divertido #perrosdeinstagram #carrera",
    likes: 3120,
    likedByUser: false,
    commentsCount: 143,
    category: "funny"
  },
  {
    id: "reel-3",
    petName: "Garfield",
    avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=150",
    videoUrl: "https://videos.pexels.com/video-files/3090886/3090886-hd_1080_1920_30fps.mp4",
    caption: "Intentando cazar una pluma invisible... El misterioso arte de ser gato 🐈‍⬛✨ #divertido #gato #juego",
    likes: 980,
    likedByUser: false,
    commentsCount: 38,
    category: "funny"
  },
  {
    id: "reel-4",
    petName: "Nala",
    avatar: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&q=80&w=150",
    videoUrl: "https://videos.pexels.com/video-files/8538257/8538257-hd_1080_1920_25fps.mp4",
    caption: "¡Aprendiendo a sentarse por una recompensa! El entrenamiento también puede ser delicioso 🦴✨ #entrenamiento #inteligente #obediencia",
    likes: 2450,
    likedByUser: false,
    commentsCount: 110,
    category: "training"
  },
  {
    id: "reel-5",
    petName: "Boby",
    avatar: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=150",
    videoUrl: "https://videos.pexels.com/video-files/4206584/4206584-hd_1080_1920_30fps.mp4",
    caption: "Chill time... Relajándose en el pasto y sintiendo la brisa. ¡Día de relax total! 🍃🐕 #relajantes #naturaleza #relax",
    likes: 1205,
    likedByUser: false,
    commentsCount: 65,
    category: "relaxing"
  }
];

const MOCK_LOST_PETS = [
  {
    id: "lost-1",
    petName: "Toby",
    type: "dog",
    breed: "Beagle",
    photoUrl: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&q=80&w=400",
    lastSeen: "Colonia Condesa, cerca del Parque México",
    date: "2026-06-01",
    reward: "$2,000 MXN",
    contact: "55-1234-5678 (Pedro)",
    description: "Trae un collar azul sin placa. Es muy asustadizo pero no es agresivo. Responde al nombre de Toby.",
    status: "lost"
  },
  {
    id: "lost-2",
    petName: "Mimi",
    type: "cat",
    breed: "Calico",
    photoUrl: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=400",
    lastSeen: "Av. Universidad, frente a la plaza comercial",
    date: "2026-05-28",
    reward: "$1,500 MXN (Se agradece cualquier informe)",
    contact: "55-8765-4321 (Ana)",
    description: "Tiene ojos verdes grandes, es manchada de tres colores (blanco, negro, naranja). Trae collar rojo de cascabel.",
    status: "lost"
  },
  {
    id: "lost-3",
    petName: "Ringo",
    type: "dog",
    breed: "Schnauzer Mini",
    photoUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=400",
    lastSeen: "Fraccionamiento Las Lomas, Calle Roble",
    date: "2026-05-30",
    reward: "Sin Recompensa Financiera (Gran Valor Sentimental)",
    contact: "55-9999-8888 (Sofía)",
    description: "Tiene 8 años, está rapado del cuerpo pero con barba y cejas largas. Es muy amigable.",
    status: "found" // Marcado como encontrado para demostrar el estado
  }
];

const MOCK_TIPS = {
  dog: [
    {
      id: "tip-d1",
      title: "Alimentación Balanceada",
      content: "Asegúrate de darle a tu perro comida adecuada para su edad y tamaño. Los cachorros necesitan proteínas extra, mientras que los perros adultos o mayores requieren menor grasa y más fibra."
    },
    {
      id: "tip-d2",
      title: "Importancia de los Paseos",
      content: "Un perro cansado es un perro feliz. Al menos 30-45 minutos de caminata diaria ayudan a prevenir problemas de conducta, ansiedad y obesidad."
    },
    {
      id: "tip-d3",
      title: "Higiene Dental",
      content: "El sarro dental puede causar infecciones graves. Acostumbra a tu perro a cepillarse los dientes dos o tres veces por semana con pasta de dientes especial para perros (¡nunca uses pasta humana!)."
    }
  ],
  cat: [
    {
      id: "tip-c1",
      title: "Hidratación Constante",
      content: "Los gatos son propensos a problemas renales debido a que no beben suficiente agua. Combina comida seca con húmeda y considera comprar una fuente de agua para incentivar su curiosidad."
    },
    {
      id: "tip-c2",
      title: "Rascadores en Casa",
      content: "Rascadores de cuerda de yute o cartón corrugado son indispensables. Ayudan a que tu gato limpie sus uñas, marque su territorio y libere el estrés diario."
    },
    {
      id: "tip-c3",
      title: "Espacio Vertical",
      content: "A los gatos les encanta la altura porque les da seguridad. Coloca repisas o árboles rascadores altos para que puedan observar su entorno cómodamente."
    }
  ],
  other: [
    {
      id: "tip-o1",
      title: "Visitas Periódicas al Veterinario",
      content: "Incluso si tu mascota parece sana, un chequeo preventivo cada 6-12 meses puede detectar enfermedades de manera temprana."
    },
    {
      id: "tip-o2",
      title: "Socialización Temprana",
      content: "Expón a tus mascotas a diferentes personas, entornos y otros animales en sus primeros meses de vida para evitar comportamientos temerosos u hostiles en el futuro."
    }
  ]
};

// Exportar para usar en app.js
window.MOCK_PETS = MOCK_PETS;
window.MOCK_POSTS = MOCK_POSTS;
window.MOCK_REELS = MOCK_REELS;
window.MOCK_LOST_PETS = MOCK_LOST_PETS;
window.MOCK_TIPS = MOCK_TIPS;
