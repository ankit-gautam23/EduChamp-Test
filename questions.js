// Comprehensive Question Pool for EduChamp Test
// Questions are categorized by subject and difficulty level

const allQuestions = {
    science: {
        chemistry: {
            easy: [
                {
                    question: "What is the chemical symbol for gold?",
                    options: ["Au", "Ag", "Fe", "Cu"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "What is the most abundant element in the Earth's atmosphere?",
                    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the pH of a neutral solution?",
                    options: ["0", "7", "14", "10"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which gas is known as the 'silent killer'?",
                    options: ["Carbon monoxide", "Carbon dioxide", "Nitrogen", "Oxygen"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "What is the chemical formula for water?",
                    options: ["H2O", "CO2", "O2", "N2"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "Which metal is liquid at room temperature?",
                    options: ["Mercury", "Gallium", "Cesium", "Francium"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "What is the atomic number of carbon?",
                    options: ["4", "6", "8", "12"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which gas do plants absorb during photosynthesis?",
                    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
                    correct: 1,
                    difficulty: "easy"
                }
            ],
            medium: [
                {
                    question: "What is the molecular formula for glucose?",
                    options: ["C6H12O6", "C12H22O11", "CH3COOH", "NaHCO3"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Which element has the highest electronegativity?",
                    options: ["Oxygen", "Nitrogen", "Fluorine", "Chlorine"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "What is the valency of carbon in methane (CH4)?",
                    options: ["2", "3", "4", "5"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "Which gas is responsible for acid rain?",
                    options: ["CO2", "SO2", "NO2", "All of these"],
                    correct: 3,
                    difficulty: "medium"
                },
                {
                    question: "What is the chemical name for table salt?",
                    options: ["Sodium chloride", "Potassium chloride", "Calcium chloride", "Magnesium chloride"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Which metal is most reactive?",
                    options: ["Sodium", "Potassium", "Lithium", "Cesium"],
                    correct: 3,
                    difficulty: "medium"
                },
                {
                    question: "What is the atomic mass unit of carbon-12?",
                    options: ["6", "12", "14", "16"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "Which gas is called the 'greenhouse gas'?",
                    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
                    correct: 2,
                    difficulty: "medium"
                }
            ],
            hard: [
                {
                    question: "What is the hybridization of carbon in ethane (C2H6)?",
                    options: ["sp", "sp2", "sp3", "sp3d"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "Which quantum number determines the shape of an orbital?",
                    options: ["Principal", "Azimuthal", "Magnetic", "Spin"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is the IUPAC name for CH3-CH2-CH2-CH3?",
                    options: ["Methane", "Ethane", "Propane", "Butane"],
                    correct: 3,
                    difficulty: "hard"
                },
                {
                    question: "Which law states that pressure and volume are inversely proportional?",
                    options: ["Boyle's Law", "Charles's Law", "Gay-Lussac's Law", "Avogadro's Law"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the oxidation state of carbon in CO2?",
                    options: ["+2", "+4", "-2", "-4"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Which type of bond is formed by sharing of electrons unequally?",
                    options: ["Ionic bond", "Covalent bond", "Polar covalent bond", "Metallic bond"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "What is the molecular geometry of H2O?",
                    options: ["Linear", "Trigonal planar", "Bent", "Tetrahedral"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "Which gas follows the ideal gas law most closely?",
                    options: ["Helium", "Nitrogen", "Carbon dioxide", "Ammonia"],
                    correct: 0,
                    difficulty: "hard"
                }
            ]
        },
        physics: {
            easy: [
                {
                    question: "What is the SI unit of force?",
                    options: ["Joule", "Watt", "Newton", "Pascal"],
                    correct: 2,
                    difficulty: "easy"
                },
                {
                    question: "What is the speed of light in vacuum?",
                    options: ["3 × 10^8 m/s", "3 × 10^5 m/s", "3 × 10^10 m/s", "3 × 10^6 m/s"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "Which color has the longest wavelength?",
                    options: ["Red", "Blue", "Green", "Violet"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "What is the unit of electric current?",
                    options: ["Volt", "Ampere", "Ohm", "Watt"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the formula for density?",
                    options: ["mass × volume", "mass ÷ volume", "volume ÷ mass", "mass + volume"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which force pulls objects toward the Earth?",
                    options: ["Magnetic force", "Gravitational force", "Electric force", "Nuclear force"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the SI unit of energy?",
                    options: ["Watt", "Joule", "Newton", "Pascal"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which mirror forms a virtual image?",
                    options: ["Concave mirror", "Convex mirror", "Plane mirror", "Both B and C"],
                    correct: 3,
                    difficulty: "easy"
                }
            ],
            medium: [
                {
                    question: "What is the formula for kinetic energy?",
                    options: ["mgh", "½mv²", "Fd", "Pt"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "Which law states that every action has an equal and opposite reaction?",
                    options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "What is the unit of power?",
                    options: ["Joule", "Watt", "Newton", "Ampere"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "Which wave can travel through vacuum?",
                    options: ["Sound wave", "Light wave", "Water wave", "Seismic wave"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is Ohm's Law?",
                    options: ["V = IR", "P = VI", "F = ma", "E = mc²"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Which lens is thicker in the middle?",
                    options: ["Concave lens", "Convex lens", "Plane lens", "Bifocal lens"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the principle of conservation of energy?",
                    options: ["Energy can be created", "Energy can be destroyed", "Energy cannot be created or destroyed", "Energy can be converted"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "Which color has the highest frequency?",
                    options: ["Red", "Green", "Blue", "Violet"],
                    correct: 3,
                    difficulty: "medium"
                }
            ],
            hard: [
                {
                    question: "What is the relativistic mass-energy equivalence formula?",
                    options: ["E = mc²", "E = ½mv²", "E = mgh", "E = Pt"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the de Broglie wavelength formula?",
                    options: ["λ = h/p", "λ = c/f", "λ = v/f", "λ = 2πr"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "Which quantum number describes the orientation of an orbital?",
                    options: ["n", "l", "m", "s"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "What is the formula for centripetal force?",
                    options: ["F = ma", "F = mv²/r", "F = mg", "F = kx"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Which phenomenon explains the bending of light around obstacles?",
                    options: ["Reflection", "Refraction", "Diffraction", "Dispersion"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "What is the work-energy theorem?",
                    options: ["W = Fd", "W = ΔK", "W = Pt", "W = mgh"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Which law describes the relationship between pressure and volume in gases?",
                    options: ["Boyle's Law", "Charles's Law", "Gay-Lussac's Law", "Avogadro's Law"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the principle of superposition?",
                    options: ["Waves can interfere", "Forces can be added", "Both A and B", "Neither A nor B"],
                    correct: 2,
                    difficulty: "hard"
                }
            ]
        },
        biology: {
            easy: [
                {
                    question: "What is the powerhouse of the cell?",
                    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which gas do plants release during photosynthesis?",
                    options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the largest organ in the human body?",
                    options: ["Heart", "Brain", "Liver", "Skin"],
                    correct: 3,
                    difficulty: "easy"
                },
                {
                    question: "How many bones are in the human body?",
                    options: ["156", "206", "256", "306"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the study of plants called?",
                    options: ["Zoology", "Botany", "Microbiology", "Ecology"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which blood group is called the universal donor?",
                    options: ["A", "B", "AB", "O"],
                    correct: 3,
                    difficulty: "easy"
                },
                {
                    question: "What is the main function of red blood cells?",
                    options: ["Fight infection", "Carry oxygen", "Clot blood", "Produce antibodies"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Which organ filters blood in the human body?",
                    options: ["Heart", "Liver", "Kidney", "Lung"],
                    correct: 2,
                    difficulty: "easy"
                }
            ],
            medium: [
                {
                    question: "What is the process of cell division called?",
                    options: ["Mitosis", "Meiosis", "Both A and B", "Neither A nor B"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "Which hormone regulates blood sugar levels?",
                    options: ["Adrenaline", "Insulin", "Thyroxine", "Testosterone"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the function of DNA?",
                    options: ["Energy production", "Genetic information storage", "Protein synthesis", "Cell movement"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "Which system transports nutrients in plants?",
                    options: ["Xylem", "Phloem", "Both A and B", "Neither A nor B"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "What is the main function of white blood cells?",
                    options: ["Carry oxygen", "Fight infection", "Clot blood", "Transport nutrients"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "Which organ produces bile?",
                    options: ["Stomach", "Liver", "Pancreas", "Gallbladder"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the process of breaking down food called?",
                    options: ["Digestion", "Absorption", "Excretion", "Respiration"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Which part of the brain controls balance?",
                    options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
                    correct: 1,
                    difficulty: "medium"
                }
            ],
            hard: [
                {
                    question: "What is the Hardy-Weinberg equilibrium used for?",
                    options: ["Population genetics", "Evolution", "Both A and B", "Neither A nor B"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "Which process produces ATP in mitochondria?",
                    options: ["Glycolysis", "Krebs cycle", "Electron transport chain", "All of these"],
                    correct: 3,
                    difficulty: "hard"
                },
                {
                    question: "What is the function of tRNA?",
                    options: ["DNA replication", "Protein synthesis", "Energy production", "Cell division"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Which enzyme breaks down starch?",
                    options: ["Pepsin", "Amylase", "Lipase", "Protease"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is the process of natural selection?",
                    options: ["Survival of the fittest", "Adaptation", "Evolution", "All of these"],
                    correct: 3,
                    difficulty: "hard"
                },
                {
                    question: "Which hormone is produced by the thyroid gland?",
                    options: ["Insulin", "Thyroxine", "Adrenaline", "Testosterone"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is the function of the Golgi apparatus?",
                    options: ["Protein synthesis", "Protein packaging", "Energy production", "Cell division"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Which process converts light energy to chemical energy?",
                    options: ["Respiration", "Photosynthesis", "Fermentation", "Digestion"],
                    correct: 1,
                    difficulty: "hard"
                }
            ]
        }
    },
    math: {
        algebra: {
            easy: [
                {
                    question: "What is 2x + 3x?",
                    options: ["5x", "6x", "5x²", "6x²"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "Solve for x: x + 5 = 12",
                    options: ["5", "7", "12", "17"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the value of 3²?",
                    options: ["6", "9", "12", "15"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "Simplify: 4x - 2x + 3",
                    options: ["2x + 3", "6x + 3", "2x - 3", "6x - 3"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "What is 5 × 0?",
                    options: ["0", "5", "1", "Undefined"],
                    correct: 0,
                    difficulty: "easy"
                },
                {
                    question: "Solve: 2x = 10",
                    options: ["2", "5", "8", "12"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is -3 + 7?",
                    options: ["-10", "-4", "4", "10"],
                    correct: 2,
                    difficulty: "easy"
                },
                {
                    question: "What is 8 ÷ 2?",
                    options: ["2", "4", "6", "8"],
                    correct: 1,
                    difficulty: "easy"
                }
            ],
            medium: [
                {
                    question: "Solve: 3x + 4 = 16",
                    options: ["3", "4", "5", "6"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is (x + 2)(x - 2)?",
                    options: ["x² - 4", "x² + 4", "x² - 2x + 4", "x² + 2x - 4"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Solve: 2x + 3 = 5x - 6",
                    options: ["1", "2", "3", "4"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "What is the slope of y = 2x + 3?",
                    options: ["2", "3", "5", "6"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Factor: x² - 9",
                    options: ["(x + 3)(x - 3)", "(x + 9)(x - 9)", "(x + 3)²", "(x - 3)²"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "Solve: x² = 16",
                    options: ["±4", "±8", "4", "8"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "What is the y-intercept of y = 3x + 5?",
                    options: ["3", "5", "8", "15"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "Simplify: (x + 1)²",
                    options: ["x² + 1", "x² + 2x + 1", "x² + x + 1", "x² + 2"],
                    correct: 1,
                    difficulty: "medium"
                }
            ],
            hard: [
                {
                    question: "Solve: x² + 5x + 6 = 0",
                    options: ["x = -2, -3", "x = 2, 3", "x = -1, -6", "x = 1, 6"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the vertex of y = x² - 4x + 3?",
                    options: ["(2, -1)", "(-2, 1)", "(2, 1)", "(-2, -1)"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "Solve: 2x² - 7x + 3 = 0",
                    options: ["x = 1/2, 3", "x = -1/2, -3", "x = 1, 3", "x = -1, -3"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the domain of f(x) = √(x - 2)?",
                    options: ["x ≥ 0", "x ≥ 2", "x > 2", "All real numbers"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Solve: |x - 3| = 5",
                    options: ["x = 8", "x = -2", "x = 8, -2", "x = 3, -5"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "What is the range of f(x) = x² + 1?",
                    options: ["y ≥ 0", "y ≥ 1", "y > 1", "All real numbers"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "Solve: log₂(x) = 3",
                    options: ["6", "8", "9", "12"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is the inverse of f(x) = 2x + 1?",
                    options: ["f⁻¹(x) = (x - 1)/2", "f⁻¹(x) = x/2 - 1", "f⁻¹(x) = 2x - 1", "f⁻¹(x) = x/2 + 1"],
                    correct: 0,
                    difficulty: "hard"
                }
            ]
        },
        geometry: {
            easy: [
                {
                    question: "What is the area of a square with side length 5?",
                    options: ["10", "15", "20", "25"],
                    correct: 3,
                    difficulty: "easy"
                },
                {
                    question: "What is the perimeter of a rectangle with length 6 and width 4?",
                    options: ["10", "20", "24", "28"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "How many sides does a triangle have?",
                    options: ["2", "3", "4", "5"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the area of a circle with radius 3?",
                    options: ["6π", "9π", "12π", "18π"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the volume of a cube with side length 4?",
                    options: ["16", "32", "48", "64"],
                    correct: 3,
                    difficulty: "easy"
                },
                {
                    question: "How many degrees in a right angle?",
                    options: ["45°", "60°", "90°", "180°"],
                    correct: 2,
                    difficulty: "easy"
                },
                {
                    question: "What is the circumference of a circle with diameter 10?",
                    options: ["5π", "10π", "20π", "25π"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is the area of a triangle with base 6 and height 4?",
                    options: ["12", "24", "36", "48"],
                    correct: 0,
                    difficulty: "easy"
                }
            ],
            medium: [
                {
                    question: "What is the area of a trapezoid with bases 5 and 7, height 4?",
                    options: ["20", "24", "28", "32"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the surface area of a cube with side length 3?",
                    options: ["18", "27", "36", "54"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "What is the volume of a cylinder with radius 2 and height 5?",
                    options: ["10π", "20π", "40π", "50π"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the area of a regular hexagon with side length 4?",
                    options: ["24√3", "48√3", "24", "48"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "What is the diagonal of a square with side length 6?",
                    options: ["6√2", "12", "6√3", "18"],
                    correct: 0,
                    difficulty: "medium"
                },
                {
                    question: "What is the area of a parallelogram with base 8 and height 3?",
                    options: ["11", "24", "32", "48"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the volume of a sphere with radius 3?",
                    options: ["27π", "36π", "108π", "144π"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is the area of an equilateral triangle with side length 6?",
                    options: ["9√3", "18√3", "27√3", "36√3"],
                    correct: 0,
                    difficulty: "medium"
                }
            ],
            hard: [
                {
                    question: "What is the area of a circle inscribed in a square with side length 8?",
                    options: ["16π", "32π", "64π", "128π"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the volume of a cone with radius 3 and height 4?",
                    options: ["12π", "24π", "36π", "48π"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the area of a sector with radius 5 and central angle 60°?",
                    options: ["25π/6", "25π/3", "50π/3", "25π"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the surface area of a sphere with radius 4?",
                    options: ["32π", "64π", "128π", "256π"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is the area of a regular octagon with side length 5?",
                    options: ["100(1 + √2)", "200(1 + √2)", "50(1 + √2)", "25(1 + √2)"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the volume of a pyramid with base area 16 and height 6?",
                    options: ["32", "48", "64", "96"],
                    correct: 0,
                    difficulty: "hard"
                },
                {
                    question: "What is the area of an ellipse with major axis 8 and minor axis 6?",
                    options: ["24π", "48π", "96π", "192π"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is the lateral surface area of a cone with radius 3 and slant height 5?",
                    options: ["15π", "30π", "45π", "60π"],
                    correct: 0,
                    difficulty: "hard"
                }
            ]
        },
        arithmetic: {
            easy: [
                {
                    question: "What is 15 + 27?",
                    options: ["40", "42", "44", "46"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is 8 × 7?",
                    options: ["49", "54", "56", "63"],
                    correct: 2,
                    difficulty: "easy"
                },
                {
                    question: "What is 100 ÷ 4?",
                    options: ["20", "25", "30", "35"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is 25 - 13?",
                    options: ["10", "12", "14", "16"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is 3² + 4²?",
                    options: ["7", "12", "25", "49"],
                    correct: 2,
                    difficulty: "easy"
                },
                {
                    question: "What is 60 ÷ 5?",
                    options: ["10", "12", "15", "20"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is 9 × 8?",
                    options: ["64", "72", "80", "88"],
                    correct: 1,
                    difficulty: "easy"
                },
                {
                    question: "What is 50 + 25?",
                    options: ["65", "70", "75", "80"],
                    correct: 2,
                    difficulty: "easy"
                }
            ],
            medium: [
                {
                    question: "What is 125 ÷ 5?",
                    options: ["20", "25", "30", "35"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is 13 × 12?",
                    options: ["144", "156", "168", "180"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is 200 - 87?",
                    options: ["103", "113", "123", "133"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is 15% of 80?",
                    options: ["10", "12", "15", "20"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is 4³?",
                    options: ["12", "16", "32", "64"],
                    correct: 3,
                    difficulty: "medium"
                },
                {
                    question: "What is 3/4 of 100?",
                    options: ["50", "60", "75", "80"],
                    correct: 2,
                    difficulty: "medium"
                },
                {
                    question: "What is 18 × 15?",
                    options: ["240", "270", "300", "330"],
                    correct: 1,
                    difficulty: "medium"
                },
                {
                    question: "What is 25% of 200?",
                    options: ["40", "50", "60", "80"],
                    correct: 1,
                    difficulty: "medium"
                }
            ],
            hard: [
                {
                    question: "What is 17 × 23?",
                    options: ["361", "371", "381", "391"],
                    correct: 3,
                    difficulty: "hard"
                },
                {
                    question: "What is 5⁴?",
                    options: ["125", "250", "500", "625"],
                    correct: 3,
                    difficulty: "hard"
                },
                {
                    question: "What is 37% of 150?",
                    options: ["45.5", "50.5", "55.5", "60.5"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "What is 256 ÷ 16?",
                    options: ["12", "14", "16", "18"],
                    correct: 2,
                    difficulty: "hard"
                },
                {
                    question: "What is 19 × 21?",
                    options: ["359", "369", "379", "399"],
                    correct: 3,
                    difficulty: "hard"
                },
                {
                    question: "What is 2⁷?",
                    options: ["64", "128", "256", "512"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is 3/8 of 400?",
                    options: ["120", "150", "180", "200"],
                    correct: 1,
                    difficulty: "hard"
                },
                {
                    question: "What is 29 × 31?",
                    options: ["799", "809", "819", "829"],
                    correct: 2,
                    difficulty: "hard"
                }
            ]
        }
    }
};

// Function to shuffle an array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Function to get balanced questions with mixed difficulty levels
function getBalancedQuestions() {
    const questions = [];
    
    // Collect all questions by difficulty
    const easyQuestions = [];
    const mediumQuestions = [];
    const hardQuestions = [];
    
    // Science questions
    Object.values(allQuestions.science).forEach(subject => {
        easyQuestions.push(...subject.easy);
        mediumQuestions.push(...subject.medium);
        hardQuestions.push(...subject.hard);
    });
    
    // Math questions
    Object.values(allQuestions.math).forEach(subject => {
        easyQuestions.push(...subject.easy);
        mediumQuestions.push(...subject.medium);
        hardQuestions.push(...subject.hard);
    });
    
    // Shuffle each difficulty level
    const shuffledEasy = shuffleArray(easyQuestions);
    const shuffledMedium = shuffleArray(mediumQuestions);
    const shuffledHard = shuffleArray(hardQuestions);
    
    // Select balanced mix: 10 easy, 10 medium, 10 hard
    questions.push(...shuffledEasy.slice(0, 10));
    questions.push(...shuffledMedium.slice(0, 10));
    questions.push(...shuffledHard.slice(0, 10));
    
    // Shuffle the final selection to mix difficulty levels
    return shuffleArray(questions);
}

// Function to get questions by specific difficulty (optional)
function getQuestionsByDifficulty(difficulty, count = 10) {
    const questions = [];
    
    // Science questions
    Object.values(allQuestions.science).forEach(subject => {
        questions.push(...subject[difficulty]);
    });
    
    // Math questions
    Object.values(allQuestions.math).forEach(subject => {
        questions.push(...subject[difficulty]);
    });
    
    return shuffleArray(questions).slice(0, count);
}

// Export functions for use in test.html
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getBalancedQuestions, getQuestionsByDifficulty, allQuestions };
} 