// src/config/formConfig.js

import { Building, Users, MapPin, FileText, Upload } from 'lucide-react';

export const formSteps = [
    {
        id: 'basic',
        title: 'Basic Info',
        icon: Building,
        fields: [
          { 
            name: 'CooperativeCode', 
            label: 'Cooperative Code', 
            required: true,
            placeholder: 'Enter cooperative code'
          },
          { 
            name: 'FiscalYearId', 
            label: 'Fiscal Year', 
            required: true,
            type: 'select',
            placeholder: 'Enter cooperative code',
            options: [
                { value: 1, label: '2080/81' },
               
              ]
          },
          { 
            name: 'CoopsFullNameNep', 
            label: 'Full Name (Nepali)', 
            required: true,
            placeholder: 'सहकारीको पूरा नाम'
          },
          { 
            name: 'CoopsFullNameEng', 
            label: 'Full Name (English)', 
            required: true,
            placeholder: 'Enter full name in English'
          },
          { 
            name: 'RegisteredDate', 
            label: 'Registered Date', 
            type: 'date', 
            required: true 
          },
          { 
            name: 'RegisterYear',
            label: 'Register Year',
            required: true,
            placeholder: 'Enter register year',
            type: 'text'
          },
          { 
            name: 'RegisteredFiscalYear',
            label: 'Registered Fiscal Year',
            required: true,
            placeholder: 'Enter registered fiscal year',
            type: 'text'
          },
          { 
            name: 'ClassificationOfCooperative', 
            label: 'Registered At', 
            type: 'select',
            required: true,
            options: [
              { value: 'Federal', label: 'Federal' },
              { value: 'Province', label: 'Province' },
              { value: 'LocalLevel', label: 'Local Level' },
             
            ]
          },
          { 
            name: 'ContactMobilePhone', 
            label: 'Contact Mobile', 
            type: 'tel', 
            required: true,
            placeholder: '98XXXXXXXX'
          },
          { 
            name: 'ContactOfficePhone', 
            label: 'Office Phone', 
            type: 'tel',
            placeholder: '01-XXXXXXX'
          },
          { 
            name: 'WebUrl',  // <-- corrected field name
            label: 'Website URL', 
            type: 'url',
            placeholder: 'https://example.com'
          },
          { 
            name: 'ContactPerson', 
            label: 'Contact Person', 
            required: true,
            placeholder: 'Enter contact person name'
          },
          { 
            name: 'ContactPhone', 
            label: 'Contact Phone', 
            type: 'tel', 
            required: true,
            placeholder: '98XXXXXXXX'
          },
          { 
            name: 'ContactEmail', 
            label: 'Contact Email', 
            type: 'email', 
            required: true,
            placeholder: 'contact@example.com'
          },
          { 
            name: 'PANNo',  // <-- corrected field name
            label: 'PAN Number', 
            required: true,
            placeholder: 'Enter PAN number'
          },
          { 
            name: 'RegistrationNo', 
            label: 'Registration Number', 
            required: true,
            placeholder: 'Enter registration number'
          },
          
          { 
            name: 'WorkingArea', 
            label: 'Working Area', 
            type: 'select',
            required: true,
            options: [
              { value: 'urban', label: 'Urban' },
              { value: 'rural', label: 'Rural' },
              { value: 'both', label: 'Both' }
            ]
          },
          { 
            name: 'AnyBranchOffice', 
            label: 'Any Branch Office?', 
            type: 'select',
            options: [
              { value: true, label: 'Yes' },
              { value: false, label: 'No' }
            ]
          },
          { 
            name: 'NumberOfBranch', 
            label: 'Number of Branches', 
            type: 'number',
            placeholder: 'Enter number of branches'
          }
        ]
      },
      
  {
    id: 'address',
    title: 'Address',
    icon: MapPin,
    fields: [
      { 
        name: 'Province', 
        label: 'Province', 
        type: 'select',
        required: true,
        options: [
          { value: 'koshi', label: 'Koshi' },
          { value: 'madhesh', label: 'Madhesh' },
          { value: 'bagmati', label: 'Bagmati' },
          { value: 'gandaki', label: 'Gandaki' },
          { value: 'lumbini', label: 'Lumbini' },
          { value: 'karnali', label: 'Karnali' },
          { value: 'sudurpashchim', label: 'Sudurpashchim' }
        ]
      },
      { 
        name: 'District', 
        label: 'District', 
        required: true,
        placeholder: 'Enter district name'
      },
      { 
        name: 'LocalLevel', 
        label: 'Local Level', 
        required: true,
        placeholder: 'Enter local level'
      },
      { 
        name: 'WardNo', 
        label: 'Ward No.', 
        required: true,
        placeholder: 'Enter ward number'
      },
      { 
        name: 'HouseNo', 
        label: 'House No.',
        placeholder: 'Enter house number'
      },
      { 
        name: 'Tole', 
        label: 'Tole/Street',
        placeholder: 'Enter tole or street name'
      }
    ]
  },
  {
    id: 'financial',
    title: 'Financial Info',
    icon: FileText,
    fields: [
      { 
        name: 'TotalShareAmount', 
        label: 'Total Share Amount', 
        type: 'number', 
        required: true,
        placeholder: 'Enter total share amount'
      },
      { 
        name: 'NumberOfTotalShare', 
        label: 'Total Number of Shares', 
        type: 'number', 
        required: true,
        placeholder: 'Enter total number of shares'
      },
      { 
        name: 'NoOfTotalMaleMember', 
        label: 'Total Male Members', 
        type: 'number', 
        required: true,
        placeholder: 'Enter number of male members'
      },
      { 
        name: 'NoOfTotalFemaleMember', 
        label: 'Total Female Members', 
        type: 'number', 
        required: true,
        placeholder: 'Enter number of female members'
      },
      { 
        name: 'TotalSavingAmount', 
        label: 'Total Saving Amount', 
        type: 'number',
        placeholder: 'Enter total saving amount'
      },
      { 
        name: 'TotalLiabilities', 
        label: 'Total Liabilities', 
        type: 'number',
        placeholder: 'Enter total liabilities'
      },
      { 
        name: 'LoanInOperation', 
        label: 'Loan in Operation', 
        type: 'number',
        placeholder: 'Enter loan in operation'
      },
      { 
        name: 'TotalAmountOfInstitutionalAssets', 
        label: 'Total Institutional Assets', 
        type: 'number',
        placeholder: 'Enter total institutional assets'
      }
    ]
  },
  {
    id: 'committee',
    title: 'Committee',
    icon: Users,
    isCommitteeStep: true
  },
  {
    id: 'documents',
    title: 'Documents',
    icon: Upload,
    fields: [
      { 
        name: 'BusinessRegistrationCertificate', 
        label: 'Business Registration Certificate', 
        type: 'file', 
        required: true,
        accept: '.pdf,.jpg,.jpeg,.png'
      },
      { 
        name: 'PANCertificate', 
        label: 'PAN Certificate', 
        type: 'file', 
        required: true,
        accept: '.pdf,.jpg,.jpeg,.png'
      },
      { 
        name: 'OtherBusinessRegRelatedCertificate', 
        label: 'Other Business Related Certificate', 
        type: 'file',
        accept: '.pdf,.jpg,.jpeg,.png'
      },
      { 
        name: 'PANCard', 
        label: 'PAN Card (Committee Member)', 
        type: 'file',
        accept: '.pdf,.jpg,.jpeg,.png'
      },
      { 
        name: 'NIDCard', 
        label: 'National ID Card (Committee Member)', 
        type: 'file',
        accept: '.pdf,.jpg,.jpeg,.png'
      },
      { 
        name: 'Remarks', 
        label: 'Remarks', 
        type: 'textarea',
        placeholder: 'Enter any additional remarks',
        rows: 4
      }
    ]
  }
];

export const COMMITTEE_MEMBER_FIELDS = [
  { 
    name: 'CommitteeType', 
    label: 'Committee Type', 
    type: 'select',
    required: true,
    options: [
      { value: 'executive', label: 'Executive Committee' },
      { value: 'supervisory', label: 'Supervisory Committee' },
      { value: 'other', label: 'Other' }
    ]
  },
  { 
    name: 'Position', 
    label: 'Position', 
    type: 'select',
    required: true,
    options: [
      { value: 'president', label: 'President' },
      { value: 'vice-president', label: 'Vice President' },
      { value: 'secretary', label: 'Secretary' },
      { value: 'treasurer', label: 'Treasurer' },
      { value: 'member', label: 'Member' }
    ]
  },
  { 
    name: 'MemberFirstName', 
    label: 'First Name', 
    required: true,
    placeholder: 'Enter first name'
  },
  { 
    name: 'MiddleName', 
    label: 'Middle Name',
    placeholder: 'Enter middle name'
  },
  { 
    name: 'LastName', 
    label: 'Last Name', 
    required: true,
    placeholder: 'Enter last name'
  },
  { 
    name: 'Gender', 
    label: 'Gender', 
    type: 'select',
    required: true,
    options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' },
      { value: 'other', label: 'Other' }
    ]
  },
  { 
    name: 'Ethnicity', 
    label: 'Ethnicity',
    placeholder: 'Enter ethnicity'
  },
  { 
    name: 'Email', 
    label: 'Email', 
    type: 'email', 
    required: true,
    placeholder: 'member@example.com'
  },
  { 
    name: 'Phone number', 
    label: 'Phone Number', 
    type: 'tel', 
    required: true,
    placeholder: '98XXXXXXXX'
  },
  { 
    name: 'PAN No.', 
    label: 'PAN Number',
    placeholder: 'Enter PAN number'
  },
  { 
    name: 'NID', 
    label: 'National ID',
    placeholder: 'Enter National ID'
  },
  { 
    name: 'HighestEducation', 
    label: 'Highest Education', 
    type: 'select',
    options: [
      { value: 'primary', label: 'Primary' },
      { value: 'secondary', label: 'Secondary' },
      { value: 'higher-secondary', label: 'Higher Secondary' },
      { value: 'bachelors', label: 'Bachelors' },
      { value: 'masters', label: 'Masters' },
      { value: 'doctorate', label: 'Doctorate' }
    ]
  }
];

export const getEmptyCommitteeMember = () => ({
  id: Date.now() + Math.random(),
  CommitteeType: '',
  Position: '',
  MemberFirstName: '',
  MiddleName: '',
  LastName: '',
  Gender: '',
  Ethnicity: '',
  Email: '',
  'Phone number': '',
  'PAN No.': '',
  NID: '',
  HighestEducation: ''
});

export const VALIDATION_RULES = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[0-9]{10}$/,
  url: /^https?:\/\/.+/,
  pan: /^[0-9]{9}$/,
  nid: /^[0-9]{2}-[0-9]{2}-[0-9]{2}-[0-9]{5}$/
};

export const FILE_CONSTRAINTS = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
};