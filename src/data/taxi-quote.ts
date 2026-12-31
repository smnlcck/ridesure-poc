// The questions in the taxi quote form, in order. They come from RideSure's current form:
// https://nfpireland.schemeserve.com/getquote/questions.aspx?SchemeId=13043&NewClient=true
// To change the wording, options or order, edit this file. The look is in src/components/form.
import { countries } from './countries';

export interface Question {
  name: string;
  label: string;
  // slider: 2 or 3 short options. chips: more options, pick one. checks: pick any.
  // date: a past date typed as day, month, year. start: a date from today on.
  // heading and note only show text. claims repeats claimQuestions, once for each claim.
  type:
    | 'text' | 'email' | 'tel' | 'number' | 'money' | 'textarea' | 'select' | 'slider' | 'chips' | 'checks'
    | 'date' | 'start' | 'time' | 'upload' | 'heading' | 'note' | 'claims';
  options?: string[];
  value?: string; // the answer to begin with
  hint?: string;
  placeholder?: string;
  optional?: boolean;
  width?: 'half' | 'third';
  autocomplete?: string;
  min?: number;
  max?: number;
  match?: string; // must be the same as this other answer
  link?: { label: string; href: string };
  // When to show the question: "name=answer". "&" means and, "|" means or, "," separates answers.
  showIf?: string;
}
export interface Section {
  id: string;
  title: string;
  questions: Question[];
}

const yesNo = ['Yes', 'No'];
const titles = ['Mr', 'Mrs', 'Miss', 'Ms', 'Mx', 'Dr', 'Prof.', 'Capt.', 'Lord', 'Lady', 'Major', 'Rev.', 'Master', 'Exec(s) of'];
const years = Array.from({ length: 14 }, (_, i) => String(i));
const relations = [
  'Policyholder (individual)',
  'Policyholder (company)',
  'Leasing company, 6 months or more',
  'Leasing company, less than 6 months',
  'Spouse',
  'Civil partner',
  'Common law partner',
  'Brother or sister',
  'Son or daughter',
  'Parent',
  'Other family member',
  'Insured driver who is not the policyholder',
  'Other',
];
const ireland = 'Republic of Ireland';

// The driver's own details are only needed when the driver is not the policyholder.
const otherDriver = 'holderType=Company | isDriver=No';

const address = (prefix: string, auto: boolean, showIf?: string): Question[] => {
  const fill = (name: string) => (auto ? name : 'off');
  return [
    { name: `${prefix}Building`, label: 'Company or building name', type: 'text', optional: true, autocomplete: 'off', showIf },
    { name: `${prefix}Line1`, label: 'Address line 1', type: 'text', autocomplete: fill('address-line1'), showIf },
    { name: `${prefix}Line2`, label: 'Address line 2', type: 'text', optional: true, autocomplete: fill('address-line2'), showIf },
    { name: `${prefix}Town`, label: 'Town or city', type: 'text', optional: true, width: 'third', autocomplete: fill('address-level2'), showIf },
    { name: `${prefix}County`, label: 'County', type: 'text', optional: true, width: 'third', autocomplete: fill('address-level1'), showIf },
    { name: `${prefix}Eircode`, label: 'Eircode', type: 'text', width: 'third', placeholder: 'A65 F4E2', autocomplete: fill('postal-code'), showIf },
  ];
};

export const claimQuestions: Question[] = [
  { name: 'claimDate', label: 'Date of the claim', type: 'date' },
  {
    name: 'claimType',
    label: 'Type of claim',
    type: 'chips',
    options: ['Accessories', 'Fire', 'Own damage', 'Theft', 'Third party injury', 'Third party property', 'Windscreen'],
  },
  { name: 'claimOwnCost', label: 'Cost of your own damage', type: 'money', optional: true, width: 'half' },
  { name: 'claimOtherCost', label: 'Cost of third party damage', type: 'money', optional: true, width: 'half' },
  { name: 'claimFault', label: 'Who was at fault?', type: 'slider', options: ['I was', 'Third party', 'Neither'] },
  { name: 'claimStatus', label: 'Claim status', type: 'chips', options: ['Outstanding', 'Repudiated', 'Settled', 'Withdrawn'] },
];

export const taxiQuote: Section[] = [
  {
    id: 'cover',
    title: 'Your cover',
    questions: [
      { name: 'term', label: 'Policy term', type: 'slider', options: ['Annual cover', '30 day cover'], value: 'Annual cover' },
      { name: 'startDate', label: 'When do you need cover?', type: 'start', width: 'half' },
      { name: 'startTime', label: 'Start time', type: 'time', width: 'half' },
    ],
  },
  {
    id: 'policyholder',
    title: 'The policyholder',
    questions: [
      { name: 'holderType', label: 'Are you an individual or a company?', type: 'slider', options: ['Individual', 'Company'] },
      { name: 'title', label: 'Title', type: 'select', options: titles, width: 'third', autocomplete: 'honorific-prefix', showIf: 'holderType=Individual' },
      { name: 'firstName', label: 'First name', type: 'text', width: 'third', autocomplete: 'given-name', showIf: 'holderType=Individual' },
      { name: 'surname', label: 'Surname', type: 'text', width: 'third', autocomplete: 'family-name', showIf: 'holderType=Individual' },
      { name: 'birthSurnameDiffers', label: 'Did you have a different surname at birth?', type: 'slider', options: yesNo, showIf: 'holderType=Individual' },
      { name: 'birthSurname', label: 'Surname at birth', type: 'text', autocomplete: 'off', showIf: 'holderType=Individual & birthSurnameDiffers=Yes' },
      { name: 'company', label: 'Company name', type: 'text', autocomplete: 'organization', showIf: 'holderType=Company' },
      { name: 'dob', label: 'Date of birth', type: 'date' },
      { name: 'email', label: 'Email address', type: 'email', width: 'half', placeholder: 'you@email.com', autocomplete: 'email' },
      { name: 'emailAgain', label: 'Confirm email address', type: 'email', width: 'half', placeholder: 'you@email.com', autocomplete: 'email', match: 'email' },
      { name: 'phone', label: 'Phone number', type: 'tel', optional: true, width: 'half', autocomplete: 'tel' },
      { name: 'facilitatorEmail', label: 'Facilitator email', type: 'email', optional: true, width: 'half', autocomplete: 'off' },
      { name: 'addressHeading', label: 'Address', type: 'heading' },
      { name: 'country', label: 'Country of residence', type: 'select', options: countries, value: ireland, autocomplete: 'country-name' },
      ...address('address', true),
      { name: 'isDriver', label: 'Will the policyholder be the driver of the vehicle?', type: 'slider', options: yesNo },
      { name: 'plateRental', label: 'Are you renting the taxi licence plate to the driver?', type: 'slider', options: yesNo, showIf: 'isDriver=No' },
      { name: 'plateRentalLength', label: 'How long will you be renting out the plate?', type: 'slider', options: ['Under 12 months', '12 months or more'], showIf: 'plateRental=Yes' },
    ],
  },
  {
    id: 'driver',
    title: 'The driver',
    questions: [
      { name: 'driverNote', label: 'From here on, “you” means the driver of the vehicle, not the policyholder.', type: 'note', showIf: otherDriver },
      { name: 'driverTitle', label: 'Title', type: 'select', options: titles, width: 'third', autocomplete: 'off', showIf: otherDriver },
      { name: 'driverFirstName', label: 'First name', type: 'text', width: 'third', autocomplete: 'off', showIf: otherDriver },
      { name: 'driverSurname', label: 'Surname', type: 'text', width: 'third', autocomplete: 'off', showIf: otherDriver },
      { name: 'driverDob', label: 'Date of birth', type: 'date', showIf: otherDriver },
      { name: 'driverPhone', label: 'Phone number', type: 'tel', optional: true, width: 'half', autocomplete: 'off', showIf: otherDriver },
      { name: 'driverEmail', label: 'Email address', type: 'email', optional: true, width: 'half', autocomplete: 'off', showIf: otherDriver },
      { name: 'driverCountry', label: 'Country of residence', type: 'select', options: countries, value: ireland, autocomplete: 'off', showIf: otherDriver },
      ...address('driverAddress', false, otherDriver),
      { name: 'medical', label: 'Do you have any medical conditions we should know about?', type: 'slider', options: yesNo },
      { name: 'medicalDetails', label: 'Tell us about your medical conditions', type: 'textarea', showIf: 'medical=Yes' },
      { name: 'workProvider', label: 'Who is your work provider?', type: 'slider', options: ['Any work provider', 'None'] },
      { name: 'hazardous', label: 'Do you carry hazardous goods or enter hazardous locations?', type: 'slider', options: yesNo },
      { name: 'hazardousDetails', label: 'Tell us about the hazardous goods or locations', type: 'textarea', showIf: 'hazardous=Yes' },
      { name: 'licenceHeading', label: 'Licences', type: 'heading' },
      { name: 'licenceType', label: 'What type of driving licence do you have?', type: 'chips', options: ['Full IE', 'Full UK', 'Full EU', 'Provisional', 'International', 'Other'] },
      { name: 'licenceCountry', label: 'Where was it issued?', type: 'select', options: countries, value: ireland, width: 'half' },
      { name: 'licenceNumber', label: 'Driving licence number', type: 'text', hint: 'Number 4d on your licence', width: 'half', autocomplete: 'off' },
      { name: 'licenceIssued', label: 'When was your driving licence first issued?', type: 'date' },
      { name: 'badgeIssued', label: 'When was your taxi badge first issued?', type: 'date' },
      { name: 'licenceFront', label: 'Driving licence, front', type: 'upload', width: 'half' },
      { name: 'licenceBack', label: 'Driving licence, back', type: 'upload', width: 'half' },
      { name: 'taxiLicence', label: 'Taxi licence', type: 'upload', width: 'half' },
    ],
  },
  {
    id: 'history',
    title: 'Driving history',
    questions: [
      { name: 'points', label: 'Do you currently have any penalty points?', type: 'slider', options: yesNo },
      { name: 'pointsTotal', label: 'How many points do you have?', type: 'chips', options: ['0–2', '3–4', '5–6', '7–8', '9 or more'], showIf: 'points=Yes' },
      { name: 'banned', label: 'Have you ever been disqualified from driving, or had a licence suspended or revoked?', type: 'slider', options: yesNo },
      { name: 'bannedDetails', label: 'Tell us what happened', type: 'textarea', showIf: 'banned=Yes' },
      { name: 'criminal', label: 'Have you ever been convicted of a criminal offence, or is a prosecution pending?', type: 'slider', options: yesNo },
      { name: 'criminalDetails', label: 'Tell us about the conviction or prosecution', type: 'textarea', showIf: 'criminal=Yes' },
      { name: 'taxiClaimFree', label: 'Claim-free years as a taxi driver', hint: 'In a row', type: 'select', options: years, width: 'half' },
      { name: 'carClaimFree', label: 'Claim-free years on a private car', hint: 'In a row', type: 'select', options: years, width: 'half' },
      { name: 'ncdProof', label: 'Proof of your no claims bonus', type: 'upload', optional: true, showIf: `taxiClaimFree=${years.slice(1)} | carClaimFree=${years.slice(1)}` },
      { name: 'ncdProtection', label: 'Would you like to protect your no claims discount?', type: 'slider', options: yesNo, showIf: `taxiClaimFree=${years.slice(3)}` },
      { name: 'claims', label: 'Have you had any claims in the last 3 years?', type: 'slider', options: yesNo },
      { name: 'claimsList', label: 'Claim', type: 'claims', showIf: 'claims=Yes' },
    ],
  },
  {
    // The current form also asks for the vehicle type, but "Car" is the only option.
    // It looks the vehicle up by registration. Until this site can, it asks for the details instead.
    id: 'vehicle',
    title: 'The vehicle',
    questions: [
      { name: 'reg', label: 'Registration number', type: 'text', placeholder: '231-D-12345', autocomplete: 'off' },
      { name: 'make', label: 'Make', type: 'text', placeholder: 'Toyota', width: 'half' },
      { name: 'model', label: 'Model', type: 'text', placeholder: 'Corolla', width: 'half' },
      { name: 'year', label: 'Year', type: 'number', width: 'half', min: 1900, max: new Date().getFullYear() + 1 },
      { name: 'engine', label: 'Engine size (cc)', type: 'number', width: 'half', min: 0, max: 20000 },
      { name: 'seats', label: 'Number of seats', type: 'chips', options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'] },
      { name: 'value', label: 'What is your vehicle worth?', type: 'money' },
      { name: 'purchased', label: 'When did you buy the vehicle?', type: 'date' },
      { name: 'owner', label: 'Who owns the vehicle?', type: 'select', options: relations, width: 'half' },
      { name: 'keeper', label: 'Who is the registered keeper?', type: 'select', options: relations, width: 'half' },
      { name: 'imported', label: 'Is the vehicle an import?', type: 'slider', options: yesNo },
      { name: 'modified', label: 'Has the vehicle been modified?', type: 'slider', options: yesNo },
      { name: 'modifications', label: 'Approved safety or security modifications', hint: 'Select all that apply', type: 'checks', optional: true, options: ['Alarm', 'Tracker', 'Driver and passenger partition', 'Other'], showIf: 'modified=Yes' },
      { name: 'modificationDetails', label: 'Tell us about the other modifications', type: 'textarea', showIf: 'modifications=Other' },
    ],
  },
  {
    id: 'finish',
    title: 'Final details',
    questions: [
      {
        name: 'breakdown',
        label: 'Would you like to add breakdown cover for €40?',
        hint: 'Includes home start, roadside assistance, punctures, lost keys and misfuelling, 24 hours a day. The €40 is a €25 premium and a €15 broker fee.',
        type: 'slider',
        options: yesNo,
        showIf: 'term=Annual cover',
      },
      {
        name: 'breakdownNote',
        // RideSure's own warning. Keep the wording as it is.
        label: 'Warning: The provision of this service does not require licensing, registration or authorisation by the Central Bank of Ireland, and as a result is not covered by Central Bank of Ireland rules designed to protect consumers or by a statutory compensation scheme. The breakdown service is provided by MIS Underwriting Limited.',
        type: 'note',
        link: {
          label: 'Read the breakdown policy wording (PDF)',
          href: 'https://schemeservelive.blob.core.windows.net/medialib/accounts/account_id_52644/usefuldocuments/usefuldocument_id_2959_mis%20-%20taxi%20breakdown%20policy%20wording.pdf',
        },
        showIf: 'term=Annual cover',
      },
      { name: 'retention', label: 'Can RideSure keep your details for 12 months if you don’t go ahead with a quote?', type: 'slider', options: yesNo },
    ],
  },
];
