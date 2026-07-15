// // src/data/departments.js
// // Mock hierarchical department -> semester -> subjects -> papers
// export const departments = [
//   {
//     code: "CSE",
//     name: "Computer Science & Engineering",
//     description:
//       "Covers programming, algorithms, software engineering, and computer systems.",
//     papersCount: 245,
//     popular: ["Data Structures", "Operating Systems", "Database Management"],
//     semesters: {
//       "1": [
//         {
//           code: "CSE101",
//           name: "Engineering Mathematics I",
//           papers: [
//             {
//               id: "p-cse-101-2022",
//               year: 2022,
//               name: "Engineering Mathematics I - 2022",
//               type: "End Sem",
//               url: "/papers/math_2022.pdf" // ✔ PDF File added here
//             },
//             {
//               id: "p-cse-101-2021",
//               year: 2021,
//               name: "Engineering Mathematics I - 2021",
//               type: "End Sem",
//               url: "/papers/math_2021.pdf" // (Add this file if you have it)
//             }
//           ]
//         },

//         {
//           code: "CSE102",
//           name: "Basics of Computing",
//           papers: [
//             {
//               id: "p-cse-102-2022",
//               year: 2022,
//               name: "Basics of Computing - 2022",
//               type: "Mid Sem",
//               url: "/papers/boc_2022.pdf" // (Change if you have)
//             }
//           ]
//         }
//       ],

//       "3": [
//         {
//           code: "CS301",
//           name: "Data Structures and Algorithms",
//           papers: [
//             {
//               id: "p-cs301-2023",
//               year: 2023,
//               name: "DSA - 2023",
//               type: "End Sem",
//               url: "/papers/DSA_2024.pdf"
//             },
//             {
//               id: "p-cs301-2022",
//               year: 2022,
//               name: "DSA - 2022",
//               type: "End Sem",
//               url: "/papers/dsa_2022.pdf"
//             }
//           ]
//         },

//         {
//           code: "CS305",
//           name: "Operating Systems",
//           papers: [
//             {
//               id: "p-cs305-2023",
//               year: 2023,
//               name: "Operating Systems - 2023",
//               type: "End Sem",
//               url: "/papers/OS_2024.pdf"
//             }
//           ]
//         }
//       ],

//       "5": [
//         {
//           code: "CS501",
//           name: "Database Management Systems",
//           papers: [
//             {
//               id: "p-cs501-2022",
//               year: 2022,
//               name: "DBMS - 2022",
//               type: "End Sem",
//               url: "/papers/dbms_2022.pdf"
//             }
//           ]
//         },

//         {
//           code: "CS503",
//           name: "Computer Networks",
//           papers: [
//             {
//               id: "p-cs503-2021",
//               year: 2021,
//               name: "Computer Networks - 2021",
//               type: "End Sem",
//               url: "/papers/cn_2021.pdf"
//             }
//           ]
//         }
//       ]
//     }
//   },

//   //---------------- ECE ----------------//

//   {
//     code: "ECE",
//     name: "Electronics & Communication",
//     description:
//       "Electronic circuits, signal processing and communication systems.",
//     papersCount: 189,
//     popular: ["Digital Electronics", "Signal Processing", "Communication Systems"],
//     semesters: {
//       "3": [
//         {
//           code: "EC302",
//           name: "Signals & Systems",
//           papers: [
//             {
//               id: "p-ec302-2020",
//               year: 2020,
//               name: "Signals & Systems - 2020",
//               type: "End Sem",
//               url: "/papers/sns_2020.pdf"
//             }
//           ]
//         },

//         {
//           code: "EC305",
//           name: "Analog Electronics",
//           papers: [
//             {
//               id: "p-ec305-2022",
//               year: 2022,
//               name: "Analog Electronics - 2022",
//               type: "End Sem",
//               url: "/papers/ae_2022.pdf"
//             }
//           ]
//         }
//       ]
//     }
//   },

//   //---------------- ME ----------------//

//   {
//     code: "ME",
//     name: "Mechanical Engineering",
//     description: "Thermodynamics, mechanics and materials engineering.",
//     papersCount: 128,
//     popular: ["Thermodynamics", "Fluid Mechanics"],
//     semesters: {
//       "4": [
//         {
//           code: "ME401",
//           name: "Thermodynamics",
//           papers: [
//             {
//               id: "p-me401-2022",
//               year: 2022,
//               name: "Thermodynamics - 2022",
//               type: "End Sem",
//               url: "/papers/thermo_2022.pdf"
//             }
//           ]
//         }
//       ]
//     }
//   }
// ];


// src/data/departments.js
// export const departments = [
//   {
//     code: "CSE",
//     name: "Computer Science & Engineering",
//     description:
//       "Covers programming, algorithms, software engineering, and computer systems.",
//     papersCount: 80,
//     popular: ["Data Structures", "Operating Systems", "Database Management"],
//     semesters: {
//       "1": [
//         {
//           code: "CSE101",
//           name: "Engineering Mathematics I",
//           papers: [
//             {
//               id: "p-cse-101-2022",
//               year: 2022,
//               name: "Engineering Mathematics I - 2022",
//               type: "End Sem",
//               url: "/papers/math_2022.pdf"
//             },
//             {
//               id: "p-cse-101-2021",
//               year: 2021,
//               name: "Engineering Mathematics I - 2021",
//               type: "End Sem",
//               url: "/papers/math_2021.pdf"
//             }
//           ]
//         },
//         {
//           code: "CSE102",
//           name: "Basics of Computing",
//           papers: [
//             {
//               id: "p-cse-102-2022",
//               year: 2022,
//               name: "Basics of Computing - 2022",
//               type: "Mid Sem",
//               url: "/papers/boc_2022.pdf"
//             }
//           ]
//         }
//       ],

//       "3": [
//         {
//           code: "CS301",
//           name: "Data Structures and Algorithms",
//           papers: [
//             {
//               id: "p-cs301-2023",
//               year: 2023,
//               name: "DSA - 2024",
//               type: "End Sem",
//               url: "/papers/DSA_2024.pdf" // ✔ your PDF
//             },
//             {
//               id: "p-cs301-2022",
//               year: 2022,
//               name: "DSA - 2022",
//               type: "End Sem",
//               url: "/papers/dsa_2022.pdf"
//             }
//           ]
//         },

//         {
//           code: "CS305",
//           name: "Operating Systems",
//           papers: [
//             {
//               id: "p-cs305-2023",
//               year: 2023,
//               name: "Operating Systems - 2023",
//               type: "End Sem",
//               url: "/papers/OS_2024.pdf" // ✔ your PDF
//             }
//           ]
//         }
//       ],

//       "5": [
//         {
//           code: "CS501",
//           name: "Database Management Systems",
//           papers: [
//             {
//               id: "p-cs501-2022",
//               year: 2022,
//               name: "DBMS - 2022",
//               type: "End Sem",
//               url: "/papers/DBMS_2024.pdf"
//             }
//           ]
//         },

//         {
//           code: "CS503",
//           name: "Computer Networks",
//           papers: [
//             {
//               id: "p-cs503-2021",
//               year: 2021,
//               name: "Computer Networks - 2024",
//               type: "End Sem",
//               url: "/papers/CN_2024.pdf"
//             }
//           ]
//         }
//       ]
//     }
//   },

//   // ---------------- ECE ----------------
//   {
//     code: "ECE",
//     name: "Computer Science and Business System",
//     description:
//       "Electronic circuits, signal processing and communication systems.",
//     papersCount: 32,
//     popular: ["Human Resource Management", "E-commerce(ERP)", "Business Strategy"],
//     semesters: {
//       "3": [
//         {
//           code: "PCC-CSBS701",
//           name: "Human Resource Management",
//           papers: [
//             {
//               id: "p-ec302-2020",
//               year: 2020,
//               name: "Human Resource Management",
//               type: "End Sem",
//               url: "/papers/sns_2020.pdf"
//             }
//           ]
//         },
//         {
//           code: "EC305",
//           name: "E-commerce(ERP)",
//           papers: [
//             {
//               id: "p-ec305-2022",
//               year: 2022,
//               name: "E-commerce(ERP)-2024",
//               type: "End Sem",
//               url: "/papers/ae_2022.pdf"
//             }
//           ]
//         }
//       ]
//     }
//   },

//   // ---------------- ME ----------------
//   {
//     code: "ME",
//     name: "Mechanical Engineering",
//     description: "Thermodynamics, mechanics and materials engineering.",
//     papersCount: 128,
//     popular: ["Thermodynamics", "Fluid Mechanics"],
//     semesters: {
//       "4": [
//         {
//           code: "ME401",
//           name: "Thermodynamics",
//           papers: [
//             {
//               id: "p-me401-2022",
//               year: 2022,
//               name: "Thermodynamics - 2022",
//               type: "End Sem",
//               url: "/papers/thermo_2022.pdf"
//             }
//           ]
//         }
//       ]
//     }
//   }
// ];



export const departments = [
  // -------------------------------------------
  // 1. Computer Science & Engineering (CSE)
  // -------------------------------------------
  {
    code: "CSE",
    name: "Computer Science & Engineering",
    description:
      "Programming, algorithms, software engineering, operating systems and core CS subjects.",
    papersCount: 80,
    popular: ["Data Structures", "Operating Systems", "Database Management"],
    semesters: {
      "1": [
        {
          code: "CSE101",
          name: "Engineering Mathematics I",
          papers: [
            {
              id: "p-cse-101-2022",
              year: 2022,
              name: "Engineering Mathematics I - 2022",
              type: "End Sem",
              url: "/papers/math_2022.pdf"
            },
            {
              id: "p-cse-101-2021",
              year: 2021,
              name: "Engineering Mathematics I - 2021",
              type: "End Sem",
              url: "/papers/math_2021.pdf"
            }
          ]
        },
        {
          code: "CSE102",
          name: "Basics of Computing",
          papers: [
            {
              id: "p-cse-102-2022",
              year: 2022,
              name: "Basics of Computing - 2022",
              type: "Mid Sem",
              url: "/papers/boc_2022.pdf"
            }
          ]
        }
      ],

      "3": [
        {
          code: "CS301",
          name: "Data Structures and Algorithms",
          papers: [
            {
              id: "p-cs301-2023",
              year: 2023,
              name: "DSA – 2024",
              type: "End Sem",
              url: "/papers/DSA_2024.pdf"
            },
            {
              id: "p-cs301-2022",
              year: 2022,
              name: "DSA – 2022",
              type: "End Sem",
              url: "/papers/dsa_2022.pdf"
            }
          ]
        },
        {
          code: "CS305",
          name: "Operating Systems",
          papers: [
            {
              id: "p-cs305-2023",
              year: 2023,
              name: "Operating Systems – 2023",
              type: "End Sem",
              url: "/papers/OS_2024.pdf"
            }
          ]
        }
      ],

      "5": [
        {
          code: "CS501",
          name: "Database Management Systems",
          papers: [
            {
              id: "p-cs501-2022",
              year: 2022,
              name: "DBMS – 2022",
              type: "End Sem",
              url: "/papers/DBMS_2024.pdf"
            }
          ]
        },

        {
          code: "CS503",
          name: "Computer Networks",
          papers: [
            {
              id: "p-cs503-2021",
              year: 2021,
              name: "Computer Networks – 2024",
              type: "End Sem",
              url: "/papers/CN_2024.pdf"
            }
          ]
        }
      ]
    }
  },

  // -------------------------------------------
  // 2. Computer Science & Business System (CSBS)
  // -------------------------------------------
  {
    code: "CSBS",
    name: "Computer Science & Business Systems",
    description:
      "CS + Business-focused curriculum covering programming, HR, analytics, strategy and modern computing.",
    papersCount: 60,
    popular: ["HRM", "Digital Electronics", "Business Strategy", "SE", "CN"],
    semesters: {
      // ---------------- SEM 1 ----------------
      "1": [
        {
          code: "PH-101",
          name: "Physics 1",
          papers: [
            {
              id: "p-csbs-phy1-2024",
              year: 2024,
              name: "Physics 1 – 2024",
              type: "End Sem",
              url: "/papers/PHYSICS1_2024.pdf"
            }
          ]
        },
        {
          code: "MA-101",
          name: "Mathematics 1",
          papers: [
            {
              id: "p-csbs-math1-2024",
              year: 2024,
              name: "Mathematics 1 – 2024",
              type: "End Sem",
              url: "/papers/MATH1_2024.pdf"
            }
          ]
        }
      ],

      // ---------------- SEM 2 ----------------
      "2": [
        {
          code: "MA-201",
          name: "Mathematics 2",
          papers: [
            {
              id: "p-csbs-math2-2024",
              year: 2024,
              name: "Mathematics 2 – 2024",
              type: "End Sem",
              url: "/papers/MATH2_2024.pdf"
            }
          ]
        },
        {
          code: "CH-201",
          name: "Chemistry 1",
          papers: [
            {
              id: "p-csbs-chem1-2024",
              year: 2024,
              name: "Chemistry 1 – 2024",
              type: "End Sem",
              url: "/papers/CHEM1_2024.pdf"
            }
          ]
        }
      ],

      // ---------------- SEM 3 ----------------
      "3": [
        {
          code: "ESC-301",
          name: "Digital Electronics",
          papers: [
            {
              id: "p-csbs-de-2024",
              year: 2024,
              name: "Digital Electronics – 2024",
              type: "End Sem",
              url: "/papers/DE_2024.pdf"
            }
          ]
        },
        {
          code: "PCC-CSBS301",
          name: "Data Structures & Algorithms",
          papers: [
            {
              id: "p-csbs-dsa-2024",
              year: 2024,
              name: "DSA (CSBS) – 2024",
              type: "End Sem",
              url: "/papers/CSBS_DSA_2024.pdf"
            }
          ]
        }
      ],

      // ---------------- SEM 4 ----------------
      "4": [
        {
          code: "CSBS401",
          name: "Formal Language & Automata Theory",
          papers: [
            {
              id: "p-csbs-flat-2024",
              year: 2024,
              name: "Formal Language & Automata Theory",
              type: "End Sem",
              url: "/papers/FLAT_2024.pdf"
            }
          ]
        },
        {
          code: "OOP-CSBS402",
          name: "Object-Oriented Programming",
          papers: [
            {
              id: "p-csbs-oop-2024",
              year: 2024,
              name: "Object Oriented Programming – 2024",
              type: "End Sem",
              url: "/papers/OOP_2024.pdf"
            }
          ]
        }
      ],

      // ---------------- SEM 5 ----------------
      "5": [
        {
          code: "PCC-CSBS501",
          name: "Computer Networks",
          papers: [
            {
              id: "p-csbs-cn-2024",
              year: 2024,
              name: "Computer Networks – 2024",
              type: "End Sem",
              url: "/papers/CN_2024.pdf"
            }
          ]
        },
        {
          code: "ESC-CSBS501",
          name: "Software Engineering",
          papers: [
            {
              id: "p-csbs-se-2024",
              year: 2024,
              name: "Software Engineering – 2024",
              type: "End Sem",
              url: "/papers/SE_2024.pdf"
            }
          ]
        }
      ],

      // ---------------- SEM 6 ----------------
      "6": [
        {
          code: "ESC-CSBS601",
          name: "Pattern Recognition",
          papers: [
            {
              id: "p-csbs-pr-2024",
              year: 2024,
              name: "Pattern Recognition – 2024",
              type: "End Sem",
              url: "/papers/PR_2024.pdf"
            }
          ]
        },
        {
          code: "PEC-CSBS601B",
          name: "Human Resource Interaction",
          papers: [
            {
              id: "p-csbs-hri-2024",
              year: 2024,
              name: "Human Resource Interaction – 2024",
              type: "End Sem",
              url: "/papers/HRI_2024.pdf"
            }
          ]
        }
      ]
    }
  }
];
