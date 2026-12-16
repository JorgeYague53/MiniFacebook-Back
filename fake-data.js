export let users = [
    {
        name: "Lucía Fernández",
        username: "luciafernandez",
        email: "lucia@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=47"
    },
    {
        name: "Daniel Martín",
        username: "danielmartin",
        email: "daniel@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=12"
    },
    {
        name: "Claudia Romero",
        username: "claudia_r",
        email: "claudia@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=44"
    },
    {
        name: "Álvaro Sánchez",
        username: "alvarosanchez",
        email: "alvaro@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=13"
    },
    {
        name: "Elena Torres",
        username: "elenatorres",
        email: "elena@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=45"
    },
    {
        name: "Marcos López",
        username: "marcoslopez",
        email: "marcos@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=14"
    },
    {
        name: "Paula García",
        username: "paulagarcia",
        email: "paula@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=48"
    },
    {
        name: "Hugo Moreno",
        username: "hugomoreno",
        email: "hugo@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=15"
    },
    {
        name: "Sara Jiménez",
        username: "sarajimenez",
        email: "sara@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=49"
    },
    {
        name: "Adrián Ruiz",
        username: "adrianruiz",
        email: "adrian@gmail.com",
        password: "123456",
        profilePhotoURL: "https://i.pravatar.cc/150?img=16"
    }
];

export let posts = [
    // Lucía Fernández
    {
        ownerUsername: "luciafernandez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post01/800/600",
            text: "Un paseo por la naturaleza para desconectar de todo."
        }
    },
    {
        ownerUsername: "luciafernandez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post02/800/600",
            text: "Mi pequeño rincón favorito de la ciudad."
        }
    },
    {
        ownerUsername: "luciafernandez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post03/800/600",
            text: "Nunca hay demasiados libros en una estantería."
        }
    },
    {
        ownerUsername: "luciafernandez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post04/800/600",
            text: "Los pequeños momentos son los que cuentan."
        }
    },

    // Daniel Martín
    {
        ownerUsername: "danielmartin",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post05/800/600",
            text: "Probando una receta nueva. ¡Ha salido genial!"
        }
    },
    {
        ownerUsername: "danielmartin",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post06/800/600",
            text: "Un poco de música para terminar el día."
        }
    },
    {
        ownerUsername: "danielmartin",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post07/800/600",
            text: "Descubriendo nuevos lugares este fin de semana."
        }
    },

    // Claudia Romero
    {
        ownerUsername: "claudia_r",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post08/800/600",
            text: "El arte está en todas partes si sabes dónde mirar."
        }
    },
    {
        ownerUsername: "claudia_r",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post09/800/600",
            text: "Una tarde dedicada a pintar y experimentar."
        }
    },
    {
        ownerUsername: "claudia_r",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post10/800/600",
            text: "Inspiración para mi próximo proyecto creativo."
        }
    },
    {
        ownerUsername: "claudia_r",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post11/800/600",
            text: "Los colores de este paisaje son increíbles."
        }
    },

    // Álvaro Sánchez
    {
        ownerUsername: "alvarosanchez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post12/800/600",
            text: "Entrenamiento terminado. ¡A por la siguiente semana!"
        }
    },
    {
        ownerUsername: "alvarosanchez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post13/800/600",
            text: "Unas vistas que merecen una fotografía."
        }
    },
    {
        ownerUsername: "alvarosanchez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post14/800/600",
            text: "Día de aventuras y nuevas experiencias."
        }
    },

    // Elena Torres
    {
        ownerUsername: "elenatorres",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post15/800/600",
            text: "Un desayuno tranquilo para empezar bien el día."
        }
    },
    {
        ownerUsername: "elenatorres",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post16/800/600",
            text: "Mi nueva planta ya tiene un lugar en casa."
        }
    },
    {
        ownerUsername: "elenatorres",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post17/800/600",
            text: "Un atardecer precioso para recordar."
        }
    },

    // Marcos López
    {
        ownerUsername: "marcoslopez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post18/800/600",
            text: "Explorando nuevos videojuegos este mes."
        }
    },
    {
        ownerUsername: "marcoslopez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post19/800/600",
            text: "Por fin he terminado ese proyecto que tenía pendiente."
        }
    },
    {
        ownerUsername: "marcoslopez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post20/800/600",
            text: "Un fin de semana de descanso y películas."
        }
    },

    // Paula García
    {
        ownerUsername: "paulagarcia",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post21/800/600",
            text: "Flores frescas para darle un poco de color a la semana."
        }
    },
    {
        ownerUsername: "paulagarcia",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post22/800/600",
            text: "Una cafetería nueva que merece la pena visitar."
        }
    },
    {
        ownerUsername: "paulagarcia",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post23/800/600",
            text: "Coleccionando recuerdos de cada viaje."
        }
    },
    {
        ownerUsername: "paulagarcia",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post24/800/600",
            text: "Domingo de lectura, café y tranquilidad."
        }
    },

    // Hugo Moreno
    {
        ownerUsername: "hugomoreno",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post25/800/600",
            text: "La montaña siempre es una buena idea."
        }
    },
    {
        ownerUsername: "hugomoreno",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post26/800/600",
            text: "Probando mi nueva cámara."
        }
    },
    {
        ownerUsername: "hugomoreno",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post27/800/600",
            text: "No hay nada como una escapada improvisada."
        }
    },

    // Sara Jiménez
    {
        ownerUsername: "sarajimenez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post28/800/600",
            text: "Mi último descubrimiento musical."
        }
    },
    {
        ownerUsername: "sarajimenez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post29/800/600",
            text: "Un poco de inspiración para empezar algo nuevo."
        }
    },
    {
        ownerUsername: "sarajimenez",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post30/800/600",
            text: "Hoy toca disfrutar de las pequeñas cosas."
        }
    },

    // Adrián Ruiz
    {
        ownerUsername: "adrianruiz",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post31/800/600",
            text: "Una buena conversación siempre mejora el día."
        }
    },
    {
        ownerUsername: "adrianruiz",
        postDate: new Date().getTime() - parseInt(Math.random() * 10000),
        content: {
            imgUrl: "https://picsum.photos/seed/post32/800/600",
            text: "Cerrando la semana con nuevas ideas y objetivos."
        }
    }
];

export let followers = [
    {
        followedId: "",
        followedName: "Hugo Moreno",
        followedUsername: "hugomoreno",
        followerId: "luciafernandez",
        followerName: "Lucía Fernández",
        followerUsername: "luciafernandez",
        followerImgUrl: "https://i.pravatar.cc/150?img=47"
    },
    {
        followedId: "",
        followedName: "Hugo Moreno",
        followedUsername: "hugomoreno",
        followerId: "danielmartin",
        followerName: "Daniel Martín",
        followerUsername: "danielmartin",
        followerImgUrl: "https://i.pravatar.cc/150?img=12"
    },
    {
        followedId: "",
        followedName: "Hugo Moreno",
        followedUsername: "hugomoreno",
        followerId: "claudia_r",
        followerName: "Claudia Romero",
        followerUsername: "claudia_r",
        followerImgUrl: "https://i.pravatar.cc/150?img=44"
    },
    {
        followedId: "",
        followedName: "Hugo Moreno",
        followedUsername: "hugomoreno",
        followerId: "alvarosanchez",
        followerName: "Álvaro Sánchez",
        followerUsername: "alvarosanchez",
        followerImgUrl: "https://i.pravatar.cc/150?img=13"
    },
    {
        followedId: "",
        followedName: "Hugo Moreno",
        followedUsername: "hugomoreno",
        followerId: "elenatorres",
        followerName: "Elena Torres",
        followerUsername: "elenatorres",
        followerImgUrl: "https://i.pravatar.cc/150?img=45"
    },
    {
        followedId: "",
        followedName: "Hugo Moreno",
        followedUsername: "hugomoreno",
        followerId: "marcoslopez",
        followerName: "Marcos López",
        followerUsername: "marcoslopez",
        followerImgUrl: "https://i.pravatar.cc/150?img=14"
    }
];