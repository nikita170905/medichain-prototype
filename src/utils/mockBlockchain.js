import { ethers } from 'ethers';
import { faker } from '@faker-js/faker';

// Generate realistic-looking Ethereum addresses
export function makeFakeAddress() {
  const rand = ethers.hexlify(ethers.randomBytes(20));
  return ethers.getAddress(rand);
}

// Generate realistic-looking transaction hashes
export function makeFakeTxHash(seed = '') {
  return ethers.id(`${seed}-${Date.now()}-${Math.random()}`);
}

// Generate mock patient data
export function makeMockPatient() {
  const blockchainId = makeFakeAddress();
  const verified = Math.random() > 0.3; // 70% verified
  
  const records = Array.from({ length: faker.datatype.number({ min: 1, max: 5 }) }, () => ({
    id: faker.datatype.uuid(),
    title: faker.helpers.arrayElement([
      'Medical Examination Report',
      'Blood Test Results',
      'X-Ray Scan',
      'Prescription Record',
      'Surgery Report',
      'Discharge Summary'
    ]),
    uploadedAt: faker.date.past({ years: 1 }),
    txHash: makeFakeTxHash('record'),
    verified: Math.random() > 0.2, // 80% verified
    fileSize: faker.datatype.number({ min: 100, max: 5000 }) + ' KB',
    fileType: faker.helpers.arrayElement(['PDF', 'DICOM', 'JPEG', 'PNG'])
  }));

  return {
    id: faker.datatype.uuid(),
    name: faker.name.fullName(),
    patientId: faker.datatype.string(8).toUpperCase(),
    blockchainId,
    verified,
    diagnosis: faker.helpers.arrayElement([
      'General Medicine',
      'Cardiology',
      'Gastroenterology',
      'Orthopedics',
      'Neurology',
      'Dermatology',
      'Oncology',
      'Pediatrics'
    ]),
    status: faker.helpers.arrayElement(['Active', 'Discharged']),
    admissionDate: faker.date.past({ years: 1 }),
    age: faker.datatype.number({ min: 18, max: 80 }),
    roomNumber: faker.datatype.number({ min: 100, max: 500 }),
    phone: faker.phone.phoneNumber(),
    email: faker.internet.email(),
    address: faker.address.streetAddress(),
    records
  };
}

// Generate mock claim data
export function makeMockClaim() {
  const status = faker.helpers.arrayElement(['Approved', 'Pending', 'Rejected']);
  const autoProcessed = status === 'Approved' && Math.random() > 0.5;
  
  return {
    id: faker.datatype.uuid(),
    claimId: `CLM-${faker.datatype.string(8).toUpperCase()}`,
    patientName: faker.name.fullName(),
    patientId: faker.datatype.string(8).toUpperCase(),
    amount: faker.datatype.number({ min: 100, max: 50000 }),
    status,
    txHash: makeFakeTxHash('claim'),
    createdAt: faker.date.past({ months: 6 }),
    processedAt: status !== 'Pending' ? faker.date.past({ months: 3 }) : null,
    autoProcessed,
    smartContractStatus: autoProcessed ? 'Executed' : 
                        status === 'Pending' ? 'Awaiting Doctor Verification' : 
                        'Manual Review Required',
    description: faker.helpers.arrayElement([
      'Emergency Room Visit',
      'Surgery Procedure',
      'Diagnostic Tests',
      'Medication Prescription',
      'Follow-up Consultation',
      'Specialist Referral'
    ]),
    insuranceProvider: faker.company.name() + ' Insurance',
    policyNumber: faker.datatype.string(12).toUpperCase()
  };
}

// Generate mock data for the entire application
export function generateMockData({ patients = 10, claims = 6 } = {}) {
  const patientsList = Array.from({ length: patients }, makeMockPatient);
  const claimsList = Array.from({ length: claims }, makeMockClaim);
  
  // Calculate statistics
  const verifiedPatients = patientsList.filter(p => p.verified).length;
  const verifiedRecords = patientsList.reduce((acc, p) => 
    acc + p.records.filter(r => r.verified).length, 0
  );
  const totalRecords = patientsList.reduce((acc, p) => acc + p.records.length, 0);
  
  const approvedClaims = claimsList.filter(c => c.status === 'Approved').length;
  const pendingClaims = claimsList.filter(c => c.status === 'Pending').length;
  const rejectedClaims = claimsList.filter(c => c.status === 'Rejected').length;
  
  return {
    patients: patientsList,
    claims: claimsList,
    statistics: {
      totalPatients: patientsList.length,
      verifiedPatients,
      totalRecords,
      verifiedRecords,
      verificationProgress: Math.round((verifiedRecords / totalRecords) * 100),
      totalClaims: claimsList.length,
      approvedClaims,
      pendingClaims,
      rejectedClaims
    }
  };
}

// Utility function to truncate addresses/hashes for display
export function truncateAddress(address, start = 6, end = 4) {
  if (!address) return '';
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

// Utility function to format dates
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(date));
}

// Utility function to format currency
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}
