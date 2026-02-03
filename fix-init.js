const fs = require('fs');

const filePath = 'src/components/JobOfferForm.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Define default form data
const defaultFormData = `
  const defaultFormData: FormData = {
    companyName: '',
    jobTitle: '',
    industry: '',
    experienceLevel: '',
    yearsOfExperience: 0,
    baseSalary: '100,000',
    salaryAmount: 100000,
    currency: 'USD',
    bonusAmount: '',
    equityOffered: '',
    startDate: '',
    location: '',
    workArrangement: '',
    healthInsurance: false,
    retirement401k: false,
    pto: '',
    otherBenefits: '',
  };
`;

// 2. Update state initialization
// Find the JobOfferForm component start
const searchStart = 'export function JobOfferForm({ onComplete, onBack, onSaveProgress, initialData, initialStep, negotiationId }: JobOfferFormProps) {';

// Find the formData state initialization
const searchFormData = '  const [formData, setFormData] = useState<FormData>(initialData || {';
const endFormData = '  });';

// Replace formData initialization
const newInit = \`  const [formData, setFormData] = useState<FormData>({
    ...defaultFormData,
    ...initialData
  });\`;

// We need to find the whole block to replace it accurately
const fullSearch = /const \\[formData, setFormData\\] = useState<FormData>\\(initialData \\|\\| \\{[\\s\\S]*?  \\}\\);/;
const matched = content.match(fullSearch);

if (matched) {
  content = content.replace(fullSearch, defaultFormData + '\\n' + newInit);
} else {
  console.error('Could not find formData initialization block');
}

// 3. Fix handleSaveAndClose - removing redundant call and ensuring data is passed
const oldHandleSaveAndClose = /const handleSaveAndClose = \\(\\) => \\{[\\s\\S]*?\\};/;
const newHandleSaveAndClose = \`  const handleSaveAndClose = () => {
    // Pass formData with currentStep to onBack
    // This will trigger handleSaveAndClose in App.tsx which handles the database update
    onBack({ ...formData, currentStep });
  };\`;

content = content.replace(oldHandleSaveAndClose, newHandleSaveAndClose);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated JobOfferForm.tsx');
