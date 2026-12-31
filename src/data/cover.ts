// What each policy covers. The Taxi Insurance page shows only "taxi".
// The delivery values are kept here, ready for the delivery driver page:
// <CoverTable plans={['deliveryCar', 'deliveryScooter']} ... />
export const plans = {
  taxi: { name: 'Taxi', cover: 'Comprehensive', highlight: true },
  deliveryCar: { name: 'Delivery car', cover: 'Comprehensive', highlight: true },
  deliveryScooter: { name: 'Delivery scooter or motorbike', cover: 'Third party only, to 125cc', highlight: false },
};
export type Plan = keyof typeof plans;

// "Ask us" marks cover that RideSure still has to confirm.
const YES = 'Included';
const NO = 'Not included';
const ASK = 'Ask us';
export const coverRows: ({ label: string } & Record<Plan, string>)[] = [
  { label: 'Damage to other vehicles or property (up to €5m)', taxi: YES, deliveryCar: YES, deliveryScooter: YES },
  { label: 'Your legal liability for injuring other people (unlimited)', taxi: YES, deliveryCar: YES, deliveryScooter: YES },
  { label: 'Public liability cover (up to €5m)', taxi: YES, deliveryCar: ASK, deliveryScooter: ASK },
  { label: 'Loss, damage or theft of your vehicle', taxi: YES, deliveryCar: ASK, deliveryScooter: NO },
  { label: 'Windscreen cover (excess applies)', taxi: YES, deliveryCar: YES, deliveryScooter: NO },
  { label: 'Audio, communication and sat-nav equipment (excess applies)', taxi: YES, deliveryCar: ASK, deliveryScooter: NO },
];
