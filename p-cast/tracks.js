// SONGS AND EPISODES
// To add your own song: put the file in the "audio" folder and a picture in "images",
// then copy one block below and change the text. "seconds" is the length of the song.
// "wave" is the height of the small bars in the player (numbers from 8 to 100).

const tracks = [
    {
        id: "kite-weather",
        type: "song",
        title: "Kite Weather",
        artist: "P-Cast Studio",
        topic: "Happy strings",
        cover: "images/kite-weather.svg",
        file: "audio/kite-weather.m4a",
        seconds: 77,
        wave: [79,64,79,61,66,59,67,77,63,86,72,56,92,78,87,68,72,62,78,97,88,91,86,58,97,78,85,85,79,83,80,96,91,83,64,57,86,80,93,88,78,82,80,90,80,81,79,64,100,86,93,89,77,66,71,84,78,87,84,63,100,88,91,80,74,81,82,96,87,84,88,66,87,74,83,71,75,88,81,96,93,71,56,61,75,66,22,8,8,8]
    },
    {
        id: "morning-rose",
        type: "song",
        title: "Morning Rose",
        artist: "P-Cast Studio",
        topic: "Acoustic morning",
        cover: "images/morning-rose.svg",
        file: "audio/morning-rose.m4a",
        seconds: 76,
        wave: [58,36,28,75,52,36,65,47,38,63,51,41,73,59,44,69,59,48,66,59,52,61,65,51,65,67,69,65,91,62,55,84,77,49,99,68,40,84,71,41,95,77,49,83,79,55,82,76,57,81,82,65,85,76,69,75,75,75,69,68,60,68,71,76,66,96,72,60,83,77,48,100,74,51,78,65,49,80,59,50,74,63,51,84,71,60,26,8,8,8]
    },
    {
        id: "midnight-notebook",
        type: "song",
        title: "Midnight Notebook",
        artist: "P-Cast Studio",
        topic: "Lo-fi for study",
        cover: "images/midnight-notebook.svg",
        file: "audio/midnight-notebook.m4a",
        seconds: 72,
        wave: [93,32,54,51,92,29,58,63,84,31,66,71,81,28,67,76,76,25,71,82,74,23,73,79,69,43,72,87,66,54,69,90,62,53,66,95,57,46,60,91,58,57,57,96,58,66,51,100,53,63,55,100,40,63,60,89,47,67,70,86,46,75,73,83,43,71,81,77,24,72,77,72,40,74,85,69,49,73,88,65,50,68,86,56,27,63,8,8,8,8]
    },
    {
        id: "soft-reset",
        type: "song",
        title: "Soft Reset",
        artist: "P-Cast Studio",
        topic: "Calm and slow",
        cover: "images/soft-reset.svg",
        file: "audio/soft-reset.m4a",
        seconds: 75,
        wave: [53,85,86,87,95,75,85,79,86,96,90,95,95,95,95,80,82,76,83,86,86,84,88,94,80,84,80,86,95,89,99,93,92,96,83,86,76,80,88,85,86,88,92,89,81,83,85,92,91,100,94,92,97,84,85,75,79,84,81,88,84,92,94,77,84,82,91,94,94,98,94,93,84,84,80,78,86,82,89,88,90,97,75,85,84,90,82,26,8,8]
    },
    {
        id: "city-after-rain",
        type: "song",
        title: "City After Rain",
        artist: "P-Cast Studio",
        topic: "Electronic",
        cover: "images/city-after-rain.svg",
        file: "audio/city-after-rain.m4a",
        seconds: 79,
        wave: [42,59,48,48,46,45,53,52,45,48,71,79,75,68,76,71,77,76,71,73,84,98,93,80,86,84,95,89,92,89,87,92,93,84,78,90,91,95,92,82,83,71,80,73,75,82,86,99,83,91,90,87,100,82,85,77,94,99,87,90,82,92,93,90,82,82,92,93,95,80,91,92,93,93,78,85,83,97,90,73,73,73,76,76,71,75,55,9,8,8]
    },
    {
        id: "letters-in-blue",
        type: "song",
        title: "Letters in Blue",
        artist: "P-Cast Studio",
        topic: "Quiet piano",
        cover: "images/letters-in-blue.svg",
        file: "audio/letters-in-blue.m4a",
        seconds: 72,
        wave: [83,55,37,51,72,52,31,44,65,58,40,35,50,62,49,37,49,95,63,73,68,81,59,38,47,67,70,66,81,48,71,54,71,53,92,83,71,84,84,72,60,46,69,79,73,89,58,77,69,76,60,87,83,67,84,83,85,56,48,67,75,59,93,61,74,64,62,74,61,100,69,88,80,87,62,47,66,76,60,82,69,57,70,50,74,54,34,8,8,8]
    },
    {
        id: "starting-again",
        type: "episode",
        title: "The Art of Starting Again",
        artist: "Olivia Harper",
        topic: "Wellness",
        date: "2026-10-12",
        about: "Small steps, brave choices, and the quiet beauty of beginning again.",
        cover: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=300&q=80",
        file: "audio/starting-again.m4a",
        seconds: 51,
        wave: [30,58,68,65,57,32,60,69,70,55,13,35,96,56,15,49,84,72,56,67,49,15,65,62,55,63,13,46,91,13,52,85,13,57,54,14,53,86,88,72,79,21,15,89,70,83,50,15,78,89,100,20,13,79,70,60,61,13,23,64,71,53,63,36,74,61,32,13,54,54,16,75,44,65,56,15,64,84,73,24,83,41,12,32,54,56,57,38,23,9]
    },
    {
        id: "make-room",
        type: "episode",
        title: "Make Room for You",
        artist: "Ava Martinez",
        topic: "Wellness",
        date: "2026-10-05",
        about: "Finding a little calm and mental clarity in a very loud world.",
        cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80",
        file: "audio/make-room.m4a",
        seconds: 45,
        wave: [41,43,34,24,21,21,48,41,69,67,81,8,8,85,93,42,8,41,75,60,42,49,69,79,62,9,8,81,87,63,9,10,72,76,57,8,17,93,8,62,9,15,100,29,77,65,8,35,92,45,74,67,57,8,47,79,76,65,76,24,9,96,75,58,24,8,42,24,11,55,84,66,69,53,10,47,88,40,59,90,20,13,18,38,36,55,33,27,18,8]
    },
    {
        id: "future-of-ai",
        type: "episode",
        title: "The Future of AI in Everyday Life",
        artist: "Ethan Lewis",
        topic: "Technology",
        date: "2026-09-28",
        about: "How artificial intelligence is shaping the way we live, work, and connect.",
        cover: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=300&q=80",
        file: "audio/future-of-ai.m4a",
        seconds: 45,
        wave: [17,36,47,39,36,21,52,62,65,37,69,58,8,11,82,70,69,65,55,69,62,12,11,86,70,60,19,10,66,60,13,11,72,80,64,60,14,14,73,63,59,71,22,12,67,77,68,59,67,12,12,62,65,53,80,62,56,19,12,64,60,55,64,64,50,14,18,100,39,12,41,76,68,64,73,38,62,63,69,67,29,14,27,55,63,57,47,32,19,8]
    },
    {
        id: "business-purpose",
        type: "episode",
        title: "Building a Business with Purpose",
        artist: "Julian Aidan",
        topic: "Business",
        date: "2026-09-21",
        about: "Real lessons on growing a thoughtful, people-first company.",
        cover: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80",
        file: "audio/business-purpose.m4a",
        seconds: 43,
        wave: [34,36,30,24,23,38,27,80,56,8,8,84,73,13,8,55,20,79,66,58,29,11,13,84,77,67,50,51,75,66,100,38,12,11,96,72,68,66,17,10,70,97,41,14,39,67,76,73,67,15,13,81,86,75,54,70,97,71,21,14,61,99,47,48,90,74,56,12,28,62,31,14,61,66,73,82,17,79,66,77,8,15,32,47,45,33,44,31,18,8]
    },
    {
        id: "lifelong-learning",
        type: "episode",
        title: "The Power of Lifelong Learning",
        artist: "Maya Brooks",
        topic: "Education",
        date: "2026-09-14",
        about: "Why staying curious can change your work, relationships, and future.",
        cover: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=300&q=80",
        file: "audio/lifelong-learning.m4a",
        seconds: 41,
        wave: [30,16,32,20,36,31,8,59,8,95,67,11,64,56,72,53,73,85,81,10,8,99,73,62,70,86,45,79,80,31,8,17,100,85,33,83,81,51,8,35,90,63,12,9,65,93,87,64,8,8,61,95,80,43,8,57,80,74,75,83,55,10,8,64,66,63,24,86,71,8,8,84,63,39,72,72,76,86,58,23,9,8,35,25,34,26,15,21,8,8]
    },
    {
        id: "ideas-after-hours",
        type: "episode",
        title: "Ideas After Hours",
        artist: "Ethan Lewis",
        topic: "Design",
        date: "2026-09-07",
        about: "How curious people keep creating outside their nine to five.",
        cover: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=300&q=80",
        file: "audio/ideas-after-hours.m4a",
        seconds: 45,
        wave: [66,58,20,8,64,31,51,54,8,8,79,66,24,65,76,62,61,13,8,80,85,68,67,69,59,58,52,93,42,12,42,94,61,73,81,81,64,8,18,83,85,8,14,78,63,49,85,60,13,16,81,57,61,13,77,74,71,27,13,60,79,79,75,21,59,73,71,12,12,72,18,73,71,78,23,8,57,100,64,70,21,11,40,63,45,23,34,32,11,11]
    }
];
