export const SHOP_HOURS = [
  ['Sunday', null, null], ['Monday', null, null],
  ['Tuesday', 600, 1050], ['Wednesday', 600, 1050], ['Thursday', 600, 1050],
  ['Friday', 600, 900], ['Saturday', 600, 840]
];
const names = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const times = {600:'10:00 am',840:'2:00 pm',900:'3:00 pm',1050:'5:30 pm'};

export function getShopStatus(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Kentucky/Louisville',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);
  const get = type => parts.find(part => part.type === type)?.value;
  const day = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const index = names.indexOf(day);
  const today = SHOP_HOURS[index];

  // First check whether the shop is open now or will open later today.
  if (today[1] !== null) {
    if (minutes >= today[1] && minutes < today[2]) {
      return `Open now – closes at ${times[today[2]]}`;
    }
    if (minutes < today[1]) {
      return `Closed – opens today at ${times[today[1]]}`;
    }
  }

  // Only after today's hours have passed (or on a closed day), look ahead.
  for (let offset = 1; offset <= 7; offset++) {
    const next = SHOP_HOURS[(index + offset) % 7];
    if (next[1] !== null) {
      return `Closed – opens ${next[0]} at ${times[next[1]]}`;
    }
  }
  return 'Closed';
}
