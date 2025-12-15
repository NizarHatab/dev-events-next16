import Image from 'next/image';
import Link from 'next/link';

interface EventCardProps {
    title: string;
    imageUrl: string;
    date: string;
    slug: string;
    location: string;
    time?: string;
  
}
const EventCard = ({title,imageUrl,date,location,time,slug}: EventCardProps) => {
  return (
    <Link href={`/events/${slug}`} id='event-card'>
      <Image src={imageUrl} alt={title} width={400} height={300} className='poster'  />
      <div className='flex flex-row gap-2'>
        <Image src={'/icons/pin.svg'} alt='location' width={14} height={14} />
        <p className='location'>{location}</p>  
      </div>
      <p className='title'>{title}</p>
      {/* date amnd time  */}
      <div className='datetime'>
        <div>
            <Image src={'/icons/calendar.svg'} alt='date' width={14} height={14} />
            <p>{date}</p>
        </div>
        <div>
            <Image src={'/icons/clock.svg'} alt='date' width={14} height={14} />
            <p>{time}</p>
        </div>
      </div>
    </Link>
  )
}

export default EventCard
