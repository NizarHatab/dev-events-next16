export type EventItem = {
    title: string;
    imageUrl: string;
    date: string;
    slug: string;
    location: string;
    time?: string;
}
// Sample data fpr events
export const events: EventItem[] = [
    {imageUrl:'/images/event1.png',title:'Event 1',slug:'event-1',location:'New York',date:'2024-08-15',time:'10:00 AM'},
    {imageUrl:'/images/event2.png',title:'Event 2',slug:'event-2',location:'New York',date:'2024-08-15',time:'10:00 AM'},
    {imageUrl:'/images/event3.png',title:'Event 3',slug:'event-3',location:'New York',date:'2024-08-15',time:'10:00 AM'},
    {imageUrl:'/images/event4.png',title:'Event 4',slug:'event-4',location:'New York',date:'2024-08-15',time:'10:00 AM'},
    {imageUrl:'/images/event5.png',title:'Event 5',slug:'event-5',location:'New York',date:'2024-08-15',time:'10:00 AM'},
];