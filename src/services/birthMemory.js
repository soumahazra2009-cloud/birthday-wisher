// Calculates nostalgic and celestial memories from the recipient's date of birth

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function getBirthMemory(dayStr, monthStr, yearStr) {
  const day = parseInt(dayStr, 10);
  const year = parseInt(yearStr, 10);
  const monthIdx = MONTH_NAMES.findIndex(
    m => m.toLowerCase() === (monthStr || '').toLowerCase()
  );

  if (!day || monthIdx === -1 || !year) {
    // Default fallback
    return {
      formattedDate: 'A Beautiful Day',
      dayOfWeek: 'A Special Day',
      daysOnEarth: 8765,
      hoursLived: 210360,
      sunsets: 8765,
      zodiac: { sign: 'Celestial Star', symbol: '✨', trait: 'Naturally magnetic, brilliant, and unforgettable' },
      memoryHeadline: 'The Day the Stars Aligned',
      memoryStory: 'The universe celebrated your arrival, and Earth has been infinitely brighter ever since.'
    };
  }

  const birthDate = new Date(year, monthIdx, day);
  const now = new Date();
  const diffTime = Math.max(0, now - birthDate);
  const daysOnEarth = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const hoursLived = daysOnEarth * 24;
  const sunsets = daysOnEarth;

  const dayOfWeek = birthDate.toLocaleDateString('en-US', { weekday: 'long' });
  const formattedDate = `${MONTH_NAMES[monthIdx]} ${day}, ${year}`;
  const zodiac = getZodiac(day, monthIdx + 1);

  return {
    formattedDate,
    dayOfWeek,
    daysOnEarth,
    hoursLived,
    sunsets,
    zodiac,
    memoryHeadline: `Born on a ${dayOfWeek}`,
    memoryStory: `On ${formattedDate}, the world welcomed someone truly one-of-a-kind. You have been spreading joy for ${daysOnEarth.toLocaleString()} days!`
  };
}

function getZodiac(day, month) {
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return { sign: 'Aquarius', symbol: '♒', trait: 'Visionary, magnetic, effortlessly original' };
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return { sign: 'Pisces', symbol: '♓', trait: 'Deeply empathetic, dreamy, and enchanting' };
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return { sign: 'Aries', symbol: '♈', trait: 'Bold, unstoppable fire, contagious energy' };
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return { sign: 'Taurus', symbol: '♉', trait: 'Pure luxury, deeply loyal, and breathtaking' };
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return { sign: 'Gemini', symbol: '♊', trait: 'Witty, vibrant, the life of every room' };
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return { sign: 'Cancer', symbol: '♋', trait: 'Golden-hearted, protective, warm sunshine' };
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return { sign: 'Leo', symbol: '♌', trait: 'Radiant royalty, breathtaking confidence' };
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return { sign: 'Virgo', symbol: '♍', trait: 'Pure elegance, sharp intellect, unmatched grace' };
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return { sign: 'Libra', symbol: '♎', trait: 'Irresistible charm, aesthetic perfection' };
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return { sign: 'Scorpio', symbol: '♏', trait: 'Magnetic, fiercely passionate, unforgettable' };
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return { sign: 'Sagittarius', symbol: '♐', trait: 'Wild spirit, endless laughter, pure joy' };
  return { sign: 'Capricorn', symbol: '♑', trait: 'Ambitious icon, timeless beauty, unstoppable' };
}
