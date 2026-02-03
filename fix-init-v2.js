const fs = require('fs');

const filePath = 'src/components/JobOfferForm.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Define default form data
const defaultFormData = '\n  const defaultFormData: FormData = {\n    companyName: \'\',\n    jobTitle: \'\',\n    industry: \'\',\n    experienceLevel: \'\',\n    yearsOfExperience: 0,\n    baseSalary: \'100,000\',\n    salaryAmount: 100000,\n    currency: \'USD\',\n    bonusAmount: \'\',\n    equityOffered: \'\',\n    startDate: \'\',\n    location: \'\',\n    workArrangement: \'\',\n    healthInsurance: false,\n    retirement401k: false,\n    pto: \'\',\n    otherBenefits: \'\',\n  };\n';

// 2. Update state initialization
const fullSearch = /const \[formData, setFormData\] = useState<FormData>\(initialData \|\| \{[\s\S]*?  \}\);/;
const newInit = '  const [formData, setFormData] = useState<FormData>({\n    ...defaultFormData,\n    ...initialData\n  });';

content = content.replace(fullSearch, defaultFormData + '\n' + newInit);

// 3. Fix handleSaveAndClose
const oldHandleSaveAndClose = /const handleSaveAndClose = \(\) => \{[\s\S]*?\};/;
const newHandleSaveAndClose = '  const handleSaveAndClose = () => {\n    // Pass formData with currentStep to onBack\n    // This will trigger handleSaveAndClose in App.tsx which handles the database update\n    onBack({ ...formData, currentStep });\n  };';

content = content.replace(oldHandleSaveAndClose, newHandleSaveAndClose);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated JobOfferForm.tsx');
