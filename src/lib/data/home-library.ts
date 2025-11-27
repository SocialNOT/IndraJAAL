
export const libraryCategories = [
    { name: "Vedic Corpus", icon: "ScrollText", description: "Foundations of Indian wisdom." },
    { name: "Darśanas", icon: "Binary", description: "The systematic schools of thought." },
    { name: "Medical Sciences", icon: "Shield", description: "Ayurveda, Siddha, and Rasashastra." },
    { name: "Applied Sciences", icon: "FunctionSquare", description: "Mathematics, astronomy, and more." },
    { name: "Law & Polity", icon: "Landmark", description: "Dharmaśāstra and Arthaśāstra." },
    { name: "Literature & Linguistics", icon: "Feather", description: "Epics, poetry, and grammar." },
    { name: "Performance Arts", icon: "Music", description: "Music, dance, and aesthetic theory." },
    { name: "Yoga & Tantra", icon: "PersonStanding", description: "Esoteric and practical traditions." },
    { name: "Architecture & Crafts", icon: "Palmtree", description: "Vāstu, Shilpa, and applied arts." },
    { name: "Buddhist & Jain Canons", icon: "Swords", description: "Heterodox and Śramaṇa traditions." },
];

export const homeLibrary = [
    // Category 1 — Vedic, Brāhmaṇa, Āraṇyaka & Upaniṣadic Corpus (100)
    { title: "Rigveda Saṃhitā (Śākala recension)", author: "Vyasa (Compiler)", category: "Vedic Corpus" },
    { title: "Sāmaveda Saṃhitā", author: "Vyasa (Compiler)", category: "Vedic Corpus" },
    { title: "Yajurveda — Śukla & Kṛṣṇa", author: "Vyasa (Compiler)", category: "Vedic Corpus" },
    { title: "Atharvaveda Saṃhitā", author: "Vyasa (Compiler)", category: "Vedic Corpus" },
    { title: "Principal Upaniṣads", author: "Various Rishis", category: "Vedic Corpus" },

    // Category 2 — Darśanas (Philosophies), Logic & Major Commentarial Traditions (100)
    { title: "Nyāya Sūtra", author: "Gautama", category: "Darśanas" },
    { title: "Vaiśeṣika Sūtra", author: "Kaṇāda", category: "Darśanas" },
    { title: "Sāṅkhya Kārikā", author: "Īśvarakṛṣṇa", category: "Darśanas" },
    { title: "Yoga Sūtras", author: "Patañjali", category: "Darśanas" },
    { title: "Mīmāṃsā Sūtra", author: "Jaimini", category: "Darśanas" },
    { title: "Brahma Sūtra (Vedānta Sūtra)", author: "Bādarāyaṇa", category: "Darśanas" },
    { title: "Śaṅkara’s Brahma-sūtra Bhāṣya", author: "Adi Shankara", category: "Darśanas" },
    { title: "Rāmānuja’s Śrī Bhāṣya", author: "Ramanuja", category: "Darśanas" },
    
    // Category 3 — Ayurveda, Siddha, Rasashastra & Traditional Medical Sciences (100)
    { title: "Charaka Saṃhitā", author: "Charaka", category: "Medical Sciences" },
    { title: "Suśruta Saṃhitā", author: "Sushruta", category: "Medical Sciences" },
    { title: "Aṣṭāṅga Hṛdaya", author: "Vāgbhaṭa", category: "Medical Sciences" },
    { title: "Bhāvaprakāśa Nighaṇṭu", author: "Bhāvamiśra", category: "Medical Sciences" },

    // Category 4 — Mathematics, Astronomy, Geometry & Applied Sciences (Ganita, Jyotiṣa, Śulba, Metallurgy) (100)
    { title: "Āryabhaṭīya", author: "Āryabhaṭa", category: "Applied Sciences" },
    { title: "Brahmasphuṭasiddhānta", author: "Brahmagupta", category: "Applied Sciences" },
    { title: "Līlāvatī", author: "Bhāskara II", category: "Applied Sciences" },
    { title: "Śulba Sūtras", author: "Baudhāyana, Āpastamba, etc.", category: "Applied Sciences" },

    // Category 5 — Law, Polity, Administration & Economics (Artha, Dharma) (100)
    { title: "Arthaśāstra", author: "Kauṭilya", category: "Law & Polity" },
    { title: "Manusmṛti", author: "Manu", category: "Law & Polity" },
    { title: "Yājñavalkya Smṛti", author: "Yājñavalkya", category: "Law & Polity" },
    { title: "Mitākṣarā", author: "Vijñāneśvara", category: "Law & Polity" },

    // Category 6 — Classical Literature, Drama, Poetry & Linguistics (Sanskrit, Tamil, Regional Literatures) (100)
    { title: "Mahābhārata", author: "Vyasa", category: "Literature & Linguistics" },
    { title: "Rāmāyaṇa", author: "Vālmīki", category: "Literature & Linguistics" },
    { title: "Abhijñānaśākuntalam", author: "Kālidāsa", category: "Literature & Linguistics" },
    { title: "Aṣṭādhyāyī", author: "Pāṇini", category: "Literature & Linguistics" },

    // Category 7 — Music, Dance, Nāṭya (Performance Arts), Aesthetics & Theory (100)
    { title: "Nāṭyaśāstra", author: "Bharata Muni", category: "Performance Arts" },
    { title: "Sangita Ratnakara", author: "Śārṅgadeva", category: "Performance Arts" },
    { title: "Abhinavabhāratī", author: "Abhinavagupta", category: "Performance Arts" },
    { title: "Gitagovinda", author: "Jayadeva", category: "Performance Arts" },
    
    // Category 8 — Yoga, Tantra, Mantra & Esoteric Traditions (100)
    { title: "Haṭha Yoga Pradīpikā", author: "Svātmārāma", category: "Yoga & Tantra" },
    { title: "Vijñāna Bhairava Tantra", author: "Unknown", category: "Yoga & Tantra" },
    { title: "Śiva Sūtras", author: "Vasugupta", category: "Yoga & Tantra" },
    { title: "Tantrāloka", author: "Abhinavagupta", category: "Yoga & Tantra" },

    // Category 9 — Architecture, Town-planning, Vāstu, Shilpa, Crafts & Applied Arts (100)
    { title: "Manasāra", author: "Unknown", category: "Architecture & Crafts" },
    { title: "Mayamata", author: "Unknown", category: "Architecture & Crafts" },
    { title: "Samarāṅgaṇasūtradhāra", author: "Bhoja", category: "Architecture & Crafts" },
    { title: "Śilparatna", author: "Śrīkumāra", category: "Architecture & Crafts" },

    // Category 10 — Buddhist, Jain Canons, Regional & Oral Traditions, Folk Knowledge (100)
    { title: "Pāli Tipiṭaka", author: "Buddha (Oral Tradition)", category: "Buddhist & Jain Canons" },
    { title: "Jain Āgamas", author: "Mahavira (Oral Tradition)", category: "Buddhist & Jain Canons" },
    { title: "Tattvārthasūtra", author: "Umāsvāti", category: "Buddhist & Jain Canons" },
    { title: "Milindapañha", author: "Nāgasena", category: "Buddhist & Jain Canons" },
];
