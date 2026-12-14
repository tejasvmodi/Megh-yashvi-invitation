// All the wording and dates live here. Edit this file to change the invitation.

export const couple = { first: 'Yashvi', second: 'Megh' }

const map = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q)

// Every place used by the Receptions. Edit names, addresses and map searches here.
export const venues = {
  shubham: { name: 'Shubham Party Plot', address: 'Shubham Party Plot, Deesa', mapUrl: map('Shubham Party Plot Deesa') },
  godholi: { name: 'Godholi Park', address: 'Godholi Park, Near Jalaram Mandir, Highway Road, Deesa', mapUrl: 'https://maps.app.goo.gl/m9Q5EnMe4WzeA95D9' },
  navrang: { name: 'Navrang Park', address: '14, Navrang Park, Nr. SCW High School, Deesa', mapUrl: map('Navrang Park Near SCW High School Deesa') },
}

export const place = 'Deesa'
export const dateLine = '24th to 31st Jan'
export const dateLineLong = '24th to 31st Jan 2027'

// start / end use Google Calendar format. All-day style events are not used: every function has a time.
// The end times are guesses (the invitation gives start times only), so change them if you like.
export const events = [
  { id: 'dandiya', day: '24th', month: 'Jan 2027', title: 'Dandiya Raas',
    blurb: 'An evening of garba, dandiya and music. Come dressed to dance.',
    when: '24th, 8:00 pm', short: '24 Jan, 8:00 pm', venue: venues.shubham,
    start: '20270124T200000', end: '20270124T230000' },
  { id: 'haldi', day: '28th', month: 'Jan 2027', title: 'Haldi',
    blurb: 'An evening of turmeric, music and plenty of fun.',
    when: '28th, 7:00 pm', short: '28 Jan, 7:00 pm', venue: venues.godholi,
    start: '20270128T190000', end: '20270128T220000' },
  { id: 'baraat', day: '29th', month: 'Jan 2027', title: 'Baraat',
    blurb: 'The baraat arrives with music, dhol and dancing.',
    when: '29th, 5:00 pm', short: '29 Jan, 5:00 pm', venue: venues.godholi,
    start: '20270129T170000', end: '20270129T200000' },
  { id: 'hasth-melap', day: '29th', month: 'Jan 2027', title: 'Hasth Melap',
    blurb: 'The sacred joining of hands, as two families become one.',
    when: '29th, 11:00 pm', short: '29 Jan, 11:00 pm', venue: venues.navrang,
    start: '20270129T230000', end: '20270130T010000' },
  { id: 'Reception', day: '31st', month: 'Jan 2027', title: 'Reception',
    blurb: 'Join us as we celebrate together.',
    when: '31st, 6:30 pm', short: '31 Jan, 6:30 pm', venue: venues.shubham,
    start: '20270131T183000', end: '20270131T213000' },
]

export function calendarLink(ev) {
  const q = {
    action: 'TEMPLATE',
    text: `${couple.first} & ${couple.second}'s ${ev.title}`,
    dates: `${ev.start}/${ev.end}`,
    location: ev.venue.address,
    details: `${ev.title} Reception of ${couple.first} and ${couple.second}`,
  }
  q.ctz = 'Asia/Kolkata'
  return 'https://calendar.google.com/calendar/render?' +
    Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
}

export const blessings = [
  { text: 'Come with your family, bring your family and make our special day even more memorable', by: 'Tamara aashirwad ane prem ni raah joishu!' },
  { text: 'Your love and blessings mean so much to us. Leave your wishes below!', by: `${couple.first} & ${couple.second}` },
]
