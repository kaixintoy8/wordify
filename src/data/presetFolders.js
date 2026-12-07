export const PRESET_FOLDERS = [
  {
    id: "preset-a1-travel",
    title: "Seyahat & Günlük Planlar",
    cefrLevel: "A1–A2",
    theme: "Günlük Hareket ve Planlama",
    isCustom: false,
    words: [
      {
        word: "ticket",
        phonetic: "/ˈtɪk.ɪt/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A small piece of paper or digital pass showing you paid for travel or an event.",
            definitionTr: "Yolculuk veya etkinlik için bilet",
            exampleEn: "We booked our train tickets early.",
            exampleTr: "Tren biletlerimizi erkenden ayırttık."
          },
          {
            pos: "verb",
            definitionEn: "To issue an official notice or fine.",
            definitionTr: "Resmi ceza veya bildirim kesmek",
            exampleEn: "The car was ticketed for parking in a no-stopping zone.",
            exampleTr: "Duraklama yasağı olan yerde park ettiği için araca ceza kesildi."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "book",
        phonetic: "/bʊk/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A set of printed or electronic pages bound together.",
            definitionTr: "Kitap",
            exampleEn: "I read a short book on the flight.",
            exampleTr: "Uçuş sırasında kısa bir kitap okudum."
          },
          {
            pos: "verb",
            definitionEn: "To reserve a seat, room, or ticket in advance.",
            definitionTr: "Rezervasyon yaptırmak, yer ayırtmak",
            exampleEn: "Let's book a table near the window.",
            exampleTr: "Cam kenarında bir masa ayırtalım."
          }
        ],
        usedInStoryMeaningIndex: 1
      }
    ],
    story: {
      title: "Morning Departure",
      parts: [
        {
          partNumber: 1,
          textEn: "We decided to book our morning tickets a week before leaving the city.",
          textTr: "Şehirden ayrılmadan bir hafta önce sabah biletlerimizi ayırtmaya karar verdik."
        }
      ],
      wordUsages: [
        {
          word: "ticket",
          meaningSummary: "Yolculuk bileti (isim)",
          contextNote: "Yolculuk için önceden alınan bilet anlamında kullanıldı."
        },
        {
          word: "book",
          meaningSummary: "Rezervasyon yaptırmak (fiil)",
          contextNote: "Biletleri önceden ayırtmak anlamında kullanıldı."
        }
      ]
    },
    songs: [
      {
        title: "Ticket to Ride",
        artist: "The Beatles",
        lyricSnippet: "She's got a ticket to ride, and she don't care...",
        reason: "Kelimenin sözlerde geçmesi ve yolculuk/ayrılık temasını desteklemesi.",
        searchQuery: "The Beatles Ticket to Ride lyrics"
      }
    ]
  },

  {
    id: "preset-a1-everyday-life",
    title: "Günlük Yaşam & Temel İletişim",
    cefrLevel: "A1–A2",
    theme: "Günlük Rutin ve Sosyal İletişim",
    isCustom: false,
    words: [
      {
        word: "morning",
        phonetic: "/ˈmɔː.nɪŋ/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The early part of the day from sunrise until noon.",
            definitionTr: "Sabah, gün doğumundan öğleye kadar olan zaman",
            exampleEn: "She drinks a cup of coffee every morning before work.",
            exampleTr: "İşe gitmeden önce her sabah bir fincan kahve içer."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "market",
        phonetic: "/ˈmɑː.kɪt/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A place where people buy and sell fresh food or goods.",
            definitionTr: "Pazar, çarşı, alışveriş yeri",
            exampleEn: "We bought fresh apples and bread at the local market.",
            exampleTr: "Yerel pazardan taze elma ve ekmek aldık."
          },
          {
            pos: "verb",
            definitionEn: "To advertise and promote a product to customers.",
            definitionTr: "Pazarlamak, tanıtımını yapmak",
            exampleEn: "They market their handmade soaps online.",
            exampleTr: "El yapımı sabunlarını internet üzerinden pazarlıyorlar."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "pass",
        phonetic: "/pɑːs/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "An official card or ticket that allows entry or travel.",
            definitionTr: "Geçiş kartı, bilet",
            exampleEn: "Keep your daily pass ready for the bus driver.",
            exampleTr: "Otobüs şoförü için günlük geçiş kartını hazır tut."
          },
          {
            pos: "verb",
            definitionEn: "To move past or go by someone or something.",
            definitionTr: "Yanından geçmek, geçmek",
            exampleEn: "We pass the bakery every day on our walk.",
            exampleTr: "Yürüyüşümüz sırasında her gün fırının önünden geçeriz."
          }
        ],
        usedInStoryMeaningIndex: 1
      },
      {
        word: "friend",
        phonetic: "/frend/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A person whom one knows well and likes.",
            definitionTr: "Arkadaş, dost",
            exampleEn: "My best friend lives just two blocks away.",
            exampleTr: "En iyi arkadaşım sadece iki sokak ötede yaşıyor."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "weather",
        phonetic: "/ˈweð.ər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The condition of the atmosphere such as rain, sun, or wind.",
            definitionTr: "Hava durumu",
            exampleEn: "The weather is sunny and warm today.",
            exampleTr: "Bugün hava güneşli ve ılık."
          },
          {
            pos: "verb",
            definitionEn: "To come safely through a difficult situation.",
            definitionTr: "Zorluğu atlatmak, göğüs germek",
            exampleEn: "The small shop managed to weather the quiet winter.",
            exampleTr: "Küçük dükkan sessiz kışı atlatmayı başardı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "window",
        phonetic: "/ˈwɪn.dəʊ/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "An opening in a wall or vehicle fitted with glass.",
            definitionTr: "Pencere",
            exampleEn: "Please open the window to let some fresh air in.",
            exampleTr: "İçeri biraz temiz hava girmesi için lütfen pencereyi aç."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "letter",
        phonetic: "/ˈlet.ər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A written message sent to someone.",
            definitionTr: "Mektup",
            exampleEn: "She received a long letter from her cousin.",
            exampleTr: "Kuzeninden uzun bir mektup aldı."
          },
          {
            pos: "noun",
            definitionEn: "A character representing a sound in an alphabet.",
            definitionTr: "Harf",
            exampleEn: "The word apple starts with the letter A.",
            exampleTr: "Apple kelimesi A harfi ile başlar."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "bridge",
        phonetic: "/brɪdʒ/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A structure built over a river or road to allow crossing.",
            definitionTr: "Köprü",
            exampleEn: "They walked across the old stone bridge at sunset.",
            exampleTr: "Gün batımında eski taş köprünün üzerinden yürüdüler."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "kitchen",
        phonetic: "/ˈkɪtʃ.ən/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A room where food is prepared and cooked.",
            definitionTr: "Mutfak",
            exampleEn: "The smell of fresh bread filled the kitchen.",
            exampleTr: "Taze ekmek kokusu mutfağı doldurdu."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "smile",
        phonetic: "/smaɪl/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To form one's mouth into a happy or friendly expression.",
            definitionTr: "Gülümsemek",
            exampleEn: "He always smiles when he sees his dog.",
            exampleTr: "Köpeğini gördüğünde her zaman gülümser."
          },
          {
            pos: "noun",
            definitionEn: "A happy facial expression.",
            definitionTr: "Gülümseme, tebessüm",
            exampleEn: "Her warm smile made everyone feel welcome.",
            exampleTr: "Sıcak gülümsemesi herkesin kendini iyi hissetmesini sağladı."
          }
        ],
        usedInStoryMeaningIndex: 1
      }
    ],
    story: {
      title: "A Bright Saturday in Town",
      parts: [
        {
          partNumber: 1,
          textEn: "On a sunny morning, Maya opened her kitchen window and checked the pleasant weather outside. She chose to pass the crowded park, walk across the stone bridge, and meet her friend at the local market. Later, they read a cheerful letter together, and Maya returned home with a warm smile.",
          textTr: "Güneşli bir sabahta Maya mutfak penceresini açtı ve dışarıdaki güzel havayı kontrol etti. Kalabalık parkın önünden geçmeyi, taş köprüden yürümeyi ve yerel pazarda arkadaşıyla buluşmayı seçti. Daha sonra birlikte neşeli bir mektup okudular ve Maya sıcak bir gülümsemeyle eve döndü."
        }
      ],
      wordUsages: [
        {
          word: "morning",
          meaningSummary: "Sabah vakti (isim)",
          contextNote: "Günün başlangıç zamanını belirtmek için kullanıldı."
        },
        {
          word: "kitchen",
          meaningSummary: "Mutfak (isim)",
          contextNote: "Pencerenin bulunduğu odayı tanımlamak için kullanıldı."
        },
        {
          word: "window",
          meaningSummary: "Pencere (isim)",
          contextNote: "Dışarıyı görmek için açılan açıklık anlamında kullanıldı."
        },
        {
          word: "weather",
          meaningSummary: "Hava durumu (isim)",
          contextNote: "Dışarıdaki güneşli atmosferi ifade etmek için kullanıldı."
        },
        {
          word: "pass",
          meaningSummary: "Önünden geçmek (fiil)",
          contextNote: "Yürüyüş rotası sırasında bir yerin yanından geçmek anlamında kullanıldı."
        },
        {
          word: "bridge",
          meaningSummary: "Köprü (isim)",
          contextNote: "Karşıya geçilen yapı anlamında kullanıldı."
        },
        {
          word: "friend",
          meaningSummary: "Arkadaş (isim)",
          contextNote: "Buluşulan kişi anlamında kullanıldı."
        },
        {
          word: "market",
          meaningSummary: "Pazar / alışveriş yeri (isim)",
          contextNote: "Buluşma noktası olarak kullanıldı."
        },
        {
          word: "letter",
          meaningSummary: "Mektup (isim)",
          contextNote: "Birlikte okunan yazılı mesaj anlamında kullanıldı."
        },
        {
          word: "smile",
          meaningSummary: "Gülümseme (isim)",
          contextNote: "Mutlu yüz ifadesi anlamında kullanıldı."
        }
      ]
    },
    songs: [
      {
        title: "Here Comes the Sun",
        artist: "The Beatles",
        lyricSnippet: "Here comes the sun, and I say it's all right...",
        reason: "Sabah enerjisi, güzel hava ve gülümseme temasıyla uyumlu olması.",
        searchQuery: "The Beatles Here Comes the Sun lyrics"
      },
      {
        title: "Count on Me",
        artist: "Bruno Mars",
        lyricSnippet: "You can count on me like one, two, three...",
        reason: "Arkadaşlık ve günlük destek temasını sade bir dille yansıtması.",
        searchQuery: "Bruno Mars Count on Me lyrics"
      }
    ]
  },

  {
    id: "preset-b1-travel-exploration",
    title: "Seyahat, Rotalar ve Keşif",
    cefrLevel: "B1",
    theme: "Seyahat ve Kültürel Keşif",
    isCustom: false,
    words: [
      {
        word: "itinerary",
        phonetic: "/aɪˈtɪn.ər.ər.i/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A planned route or detailed schedule of a journey.",
            definitionTr: "Seyahat planı, gezi rotası",
            exampleEn: "Our itinerary includes three coastal towns and a mountain village.",
            exampleTr: "Seyahat planımız üç sahil kasabası ve bir dağ köyünü içeriyor."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "compass",
        phonetic: "/ˈkʌm.pəs/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "An instrument showing the direction of magnetic north.",
            definitionTr: "Pusula",
            exampleEn: "Hikers carry a map and a compass in remote areas.",
            exampleTr: "Doğa yürüyüşçüleri ıssız bölgelerde harita ve pusula taşır."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "departure",
        phonetic: "/dɪˈpɑː.tʃər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The action of leaving a place, especially to start a journey.",
            definitionTr: "Kalkış, hareket, ayrılış",
            exampleEn: "Please arrive at the gate thirty minutes before departure.",
            exampleTr: "Lütfen kalkıştan otuz dakika önce kapıda olun."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "luggage",
        phonetic: "/ˈlʌɡ.ɪdʒ/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "Suitcases or bags used to pack personal belongings for travel.",
            definitionTr: "Bagaj, valizler",
            exampleEn: "We left our heavy luggage at the hotel reception.",
            exampleTr: "Ağır valizlerimizi otel resepsiyonuna bıraktık."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "harbor",
        phonetic: "/ˈhɑː.bər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A sheltered area of water where boats and ships can dock.",
            definitionTr: "Liman",
            exampleEn: "Fishing boats returned to the harbor before dusk.",
            exampleTr: "Balıkçı tekneleri alacakaranlıktan önce limana döndü."
          },
          {
            pos: "verb",
            definitionEn: "To keep a thought or feeling secretly in one's mind.",
            definitionTr: "İçinde beslemek, barındırmak",
            exampleEn: "She still harbored doubts about changing careers.",
            exampleTr: "Kariyer değiştirme konusunda hâlâ şüpheler barındırıyordu."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "landmark",
        phonetic: "/ˈlænd.mɑːk/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A famous or easily recognizable building or natural feature.",
            definitionTr: "Simge yapı, dönüm noktası",
            exampleEn: "The ancient clock tower is the city's most famous landmark.",
            exampleTr: "Tarihi saat kulesi şehrin en ünlü simge yapısıdır."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "currency",
        phonetic: "/ˈkʌr.ən.si/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The system of money used in a particular country.",
            definitionTr: "Para birimi, döviz",
            exampleEn: "You can exchange your currency at the airport booth.",
            exampleTr: "Havalimanındaki gişede paranızı bozdurabilirsiniz."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "scenic",
        phonetic: "/ˈsiː.nɪk/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Providing impressive views of natural scenery.",
            definitionTr: "Manzaralı, doğal güzelliği olan",
            exampleEn: "We took the scenic coastal road instead of the highway.",
            exampleTr: "Otoyol yerine manzaralı sahil yolunu tercih ettik."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "wander",
        phonetic: "/ˈwɒn.dər/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To walk slowly around without a fixed destination.",
            definitionTr: "Gezinmek, dolaşmak",
            exampleEn: "They loved to wander through narrow cobblestone streets.",
            exampleTr: "Dar Arnavut kaldırımlı sokaklarda gezinmeye bayılıyorlardı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "souvenir",
        phonetic: "/ˌsuː.vənˈɪər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "An object kept as a reminder of a place visited.",
            definitionTr: "Hatıra eşyası, hediyelik",
            exampleEn: "He bought a hand-painted ceramic plate as a souvenir.",
            exampleTr: "Hatıra olarak el boyaması seramik bir tabak aldı."
          }
        ],
        usedInStoryMeaningIndex: 0
      }
    ],
    story: {
      title: "The Coastal Ferry",
      parts: [
        {
          partNumber: 1,
          textEn: "Before departure, Leo double-checked his luggage, local currency, and printed itinerary at the busy harbor. Once the ferry arrived at the island, he used a small compass to follow a scenic trail toward a historic landmark. In the afternoon, he decided to wander through the old bazaar and picked up a wooden boat as a souvenir.",
          textTr: "Kalkıştan önce Leo kalabalık limanda bagajını, yerel para birimini ve basılı seyahat planını son kez kontrol etti. Feribot adaya ulaştığında tarihi bir simge yapıya uzanan manzaralı patikayı takip etmek için küçük bir pusula kullandı. Öğleden sonra eski çarşıda gezinmeye karar verdi ve hatıra olarak ahşap bir tekne aldı."
        }
      ],
      wordUsages: [
        {
          word: "departure",
          meaningSummary: "Kalkış anı (isim)",
          contextNote: "Yolculuğun limandan ayrılmadan önceki aşamasını anlatmak için kullanıldı."
        },
        {
          word: "luggage",
          meaningSummary: "Valiz / bagaj (isim)",
          contextNote: "Yolculuk eşyalarının kontrol edilmesi bağlamında kullanıldı."
        },
        {
          word: "currency",
          meaningSummary: "Yerel para birimi (isim)",
          contextNote: "Gidilen yerdeki harcamalar için hazır bulundurulan para anlamında kullanıldı."
        },
        {
          word: "itinerary",
          meaningSummary: "Seyahat planı (isim)",
          contextNote: "Gezi rotasını takip etmek için kullanılan plan anlamında kullanıldı."
        },
        {
          word: "harbor",
          meaningSummary: "Liman (isim)",
          contextNote: "Feribotun kalktığı kıyı bölgesi anlamında kullanıldı."
        },
        {
          word: "compass",
          meaningSummary: "Pusula (isim)",
          contextNote: "Yön bulma aracı anlamında kullanıldı."
        },
        {
          word: "scenic",
          meaningSummary: "Manzaralı (sıfat)",
          contextNote: "Yürünen patikanın görsel güzelliğini nitelemek için kullanıldı."
        },
        {
          word: "landmark",
          meaningSummary: "Simge yapı (isim)",
          contextNote: "Rotadaki dikkat çekici tarihi yapı anlamında kullanıldı."
        },
        {
          word: "wander",
          meaningSummary: "Gezinmek (fiil)",
          contextNote: "Çarşıda keyifli ve plansız dolaşmak anlamında kullanıldı."
        },
        {
          word: "souvenir",
          meaningSummary: "Hatıra eşyası (isim)",
          contextNote: "Geziden anı olarak alınan eşya anlamında kullanıldı."
        }
      ]
    },
    songs: [
      {
        title: "Castle on the Hill",
        artist: "Ed Sheeran",
        lyricSnippet: "Driving at ninety down those country lanes...",
        reason: "Yolculuk, manzaralı rotalar ve geçmiş anıları canlandırma atmosferiyle uyumlu olması.",
        searchQuery: "Ed Sheeran Castle on the Hill lyrics"
      },
      {
        title: "Send Me on My Way",
        artist: "Rusted Root",
        lyricSnippet: "I would like to reach out my hand...",
        reason: "Keşif ve yola çıkış enerjisini yansıtması.",
        searchQuery: "Rusted Root Send Me on My Way lyrics"
      }
    ]
  },

  {
    id: "preset-b2-business-workplace",
    title: "İş Dünyası, Strateji ve İletişim",
    cefrLevel: "B2",
    theme: "Profesyonel Yaşam ve Proje Yönetimi",
    isCustom: false,
    words: [
      {
        word: "negotiate",
        phonetic: "/nəˈɡəʊ.ʃi.eɪt/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To discuss something formally in order to reach an agreement.",
            definitionTr: "Müzakere etmek, pazarlık yapmak",
            exampleEn: "Both teams met to negotiate the terms of the partnership.",
            exampleTr: "Her iki ekip ortaklık şartlarını müzakere etmek için bir araya geldi."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "deadline",
        phonetic: "/ˈded.laɪn/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The latest time or date by which something must be completed.",
            definitionTr: "Son teslim tarihi",
            exampleEn: "We worked overtime to meet Friday's strict deadline.",
            exampleTr: "Cuma günkü kesin son teslim tarihine yetişmek için fazla mesai yaptık."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "consensus",
        phonetic: "/kənˈsen.səs/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "General agreement among a group of people.",
            definitionTr: "Görüş birliği, mutabakat",
            exampleEn: "After two hours of debate, the board reached a consensus.",
            exampleTr: "İki saatlik tartışmanın ardından yönetim kurulu görüş birliğine vardı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "delegate",
        phonetic: "/ˈdel.ɪ.ɡeɪt/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To assign a task or responsibility to another person.",
            definitionTr: "Görev devretmek, yetkilendirmek",
            exampleEn: "Effective managers know how to delegate routine tasks.",
            exampleTr: "Etkili yöneticiler rutin görevleri nasıl devredeceklerini bilir."
          },
          {
            pos: "noun",
            definitionEn: "A representative sent to a conference or meeting.",
            definitionTr: "Delege, temsilci",
            exampleEn: "Each country sent three delegates to the summit.",
            exampleTr: "Her ülke zirveye üç temsilci gönderdi."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "revenue",
        phonetic: "/ˈrev.ən.juː/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "Income generated from normal business operations.",
            definitionTr: "Gelir, hasılat",
            exampleEn: "Annual revenue increased by twenty percent this year.",
            exampleTr: "Yıllık gelir bu yıl yüzde yirmi arttı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "streamline",
        phonetic: "/ˈstriːm.laɪn/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To make a system or process simpler and more efficient.",
            definitionTr: "Sadeleştirmek, verimli hale getirmek",
            exampleEn: "The new software helped streamline customer support.",
            exampleTr: "Yeni yazılım müşteri desteğini daha verimli hale getirmeye yardımcı oldu."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "stakeholder",
        phonetic: "/ˈsteɪkˌhəʊl.dər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A person or group with an interest or concern in a project.",
            definitionTr: "Paydaş, ilgili taraf",
            exampleEn: "We updated all key stakeholders on the launch schedule.",
            exampleTr: "Tüm kilit paydaşları lansman takvimi hakkında bilgilendirdik."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "milestone",
        phonetic: "/ˈmaɪl.stəʊn/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "An important stage or event in the development of a project.",
            definitionTr: "Dönüm noktası, kritik aşama",
            exampleEn: "Completing the prototype was a major milestone for the engineers.",
            exampleTr: "Prototipi tamamlamak mühendisler için büyük bir dönüm noktasıydı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "feasible",
        phonetic: "/ˈfiː.zə.bəl/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Possible and practical to achieve easily or conveniently.",
            definitionTr: "Uygulanabilir, mümkün, makul",
            exampleEn: "Expanding into two new markets this quarter is not feasible.",
            exampleTr: "Bu çeyrekte iki yeni pazara açılmak uygulanabilir değil."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "allocate",
        phonetic: "/ˈæl.ə.keɪt/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To distribute resources or funds for a particular purpose.",
            definitionTr: "Tahsis etmek, ayırmak",
            exampleEn: "The director decided to allocate more budget to research.",
            exampleTr: "Direktör araştırmaya daha fazla bütçe ayırmaya karar verdi."
          }
        ],
        usedInStoryMeaningIndex: 0
      }
    ],
    story: {
      title: "Quarter Four Launch",
      parts: [
        {
          partNumber: 1,
          textEn: "With a tight deadline approaching, Clara gathered every stakeholder to negotiate a feasible launch plan. Once the team reached a consensus, she began to delegate core responsibilities and allocate funds to boost quarterly revenue. By automating reports to streamline daily operations, they hit their first major milestone right on schedule.",
          textTr: "Sıkı bir son teslim tarihi yaklaşırken Clara, uygulanabilir bir lansman planını müzakere etmek için tüm paydaşları bir araya getirdi. Ekip görüş birliğine vardıktan sonra temel sorumlulukları devretmeye ve çeyreklik geliri artırmak için fon tahsis etmeye başladı. Günlük operasyonları sadeleştirmek amacıyla raporları otomatikleştirerek ilk büyük dönüm noktalarına tam zamanında ulaştılar."
        }
      ],
      wordUsages: [
        {
          word: "deadline",
          meaningSummary: "Son teslim tarihi (isim)",
          contextNote: "Projedeki zaman sınırını belirtmek için kullanıldı."
        },
        {
          word: "stakeholder",
          meaningSummary: "Paydaş (isim)",
          contextNote: "Karar sürecinde yer alan ilgili taraflar anlamında kullanıldı."
        },
        {
          word: "negotiate",
          meaningSummary: "Müzakere etmek (fiil)",
          contextNote: "Ortak plan üzerinde anlaşma sağlamak anlamında kullanıldı."
        },
        {
          word: "feasible",
          meaningSummary: "Uygulanabilir (sıfat)",
          contextNote: "Planın gerçekçi ve yapılabilir olduğunu ifade etmek için kullanıldı."
        },
        {
          word: "consensus",
          meaningSummary: "Görüş birliği (isim)",
          contextNote: "Ekibin ortak karara varması anlamında kullanıldı."
        },
        {
          word: "delegate",
          meaningSummary: "Görev devretmek (fiil)",
          contextNote: "Sorumlulukların ekip içinde paylaştırılması bağlamında kullanıldı."
        },
        {
          word: "allocate",
          meaningSummary: "Tahsis etmek (fiil)",
          contextNote: "Bütçe ve kaynak ayırmak anlamında kullanıldı."
        },
        {
          word: "revenue",
          meaningSummary: "Gelir (isim)",
          contextNote: "Hedeflenen finansal kazanç anlamında kullanıldı."
        },
        {
          word: "streamline",
          meaningSummary: "Sadeleştirmek / verimli hale getirmek (fiil)",
          contextNote: "Operasyonel süreçleri hızlandırmak anlamında kullanıldı."
        },
        {
          word: "milestone",
          meaningSummary: "Dönüm noktası (isim)",
          contextNote: "Ulaşılan ilk kritik proje aşaması anlamında kullanıldı."
        }
      ]
    },
    songs: [
      {
        title: "Work Hard, Play Hard",
        artist: "Wiz Khalifa",
        lyricSnippet: "The bigger the bill, the harder you ball...",
        reason: "Hedef odaklı çalışma temposu ve başarı motivasyonunu yansıtması.",
        searchQuery: "Wiz Khalifa Work Hard Play Hard lyrics"
      },
      {
        title: "The Man",
        artist: "Aloe Blacc",
        lyricSnippet: "You can tell everybody, yeah you can tell everybody...",
        reason: "Kararlılık, liderlik ve özgüven temasını desteklemesi.",
        searchQuery: "Aloe Blacc The Man lyrics"
      }
    ]
  },

  {
    id: "preset-b2c1-tech-engineering",
    title: "Teknoloji, Sistemler ve Mühendislik",
    cefrLevel: "B2–C1",
    theme: "Yazılım, Donanım ve Sistem Mimarisi",
    isCustom: false,
    words: [
      {
        word: "latency",
        phonetic: "/ˈleɪ.tən.si/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The delay before a transfer of data begins following an instruction.",
            definitionTr: "Gecikme süresi",
            exampleEn: "Low latency is critical for real-time sensor networks.",
            exampleTr: "Gerçek zamanlı sensör ağları için düşük gecikme süresi kritiktir."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "protocol",
        phonetic: "/ˈprəʊ.tə.kɒl/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A set of rules governing the exchange of data between devices.",
            definitionTr: "İletişim protokolü, kurallar dizisi",
            exampleEn: "Both microcontrollers communicate using the SPI protocol.",
            exampleTr: "Her iki mikrodenetleyici de SPI protokolünü kullanarak haberleşir."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "calibrate",
        phonetic: "/ˈkæl.ɪ.breɪt/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To adjust an instrument so that its readings are accurate.",
            definitionTr: "Kalibre etmek, hassas ayar yapmak",
            exampleEn: "We need to calibrate the temperature sensor before testing.",
            exampleTr: "Testten önce sıcaklık sensörünü kalibre etmemiz gerekiyor."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "redundant",
        phonetic: "/rɪˈdʌn.dənt/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Included as a backup component in case the primary system fails.",
            definitionTr: "Yedekli, fazladan (güvenlik amaçlı)",
            exampleEn: "Aircraft rely on redundant power supplies for safety.",
            exampleTr: "Uçaklar güvenlik için yedekli güç kaynaklarına dayanır."
          },
          {
            pos: "adjective",
            definitionEn: "No longer needed or useful; repetitive.",
            definitionTr: "Gereksiz, lüzumsuz",
            exampleEn: "Removing redundant lines made the script much cleaner.",
            exampleTr: "Gereksiz satırları çıkarmak betiği çok daha temiz hale getirdi."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "bandwidth",
        phonetic: "/ˈbænd.wɪdθ/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The maximum rate of data transfer across a given path.",
            definitionTr: "Bant genişliği, veri aktarım kapasitesi",
            exampleEn: "High-resolution video streams consume significant bandwidth.",
            exampleTr: "Yüksek çözünürlüklü video akışları ciddi miktarda bant genişliği tüketir."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "firmware",
        phonetic: "/ˈfɜːm.weər/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "Permanent software programmed into a hardware device's memory.",
            definitionTr: "Donanım yazılımı, gömülü yazılım",
            exampleEn: "Updating the firmware fixed the Bluetooth connection drop.",
            exampleTr: "Donanım yazılımını güncellemek Bluetooth bağlantı kopmasını çözdü."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "threshold",
        phonetic: "/ˈθreʃ.həʊld/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "The level or point at which something starts to happen or change.",
            definitionTr: "Eşik değeri, sınır noktası",
            exampleEn: "An alarm triggers if voltage drops below the safe threshold.",
            exampleTr: "Voltaj güvenli eşik değerinin altına düşerse alarm tetiklenir."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "diagnostic",
        phonetic: "/ˌdaɪ.əɡˈnɒs.tɪk/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Concerned with identifying the nature of a fault or problem.",
            definitionTr: "Tanısal, arıza tespitine yönelik",
            exampleEn: "The engineer ran a diagnostic routine on the circuit board.",
            exampleTr: "Mühendis devre kartı üzerinde arıza tespit rutini çalıştırdı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "scalable",
        phonetic: "/ˈskeɪ.lə.bəl/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Capable of handling growing amounts of work smoothly.",
            definitionTr: "Ölçeklenebilir",
            exampleEn: "They designed a scalable cloud architecture for millions of users.",
            exampleTr: "Milyonlarca kullanıcı için ölçeklenebilir bir bulut mimarisi tasarladılar."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "anomaly",
        phonetic: "/əˈnɒm.ə.li/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "Something that deviates from what is standard, normal, or expected.",
            definitionTr: "Anormallik, sapma, olağandışılık",
            exampleEn: "The monitoring tool flagged an unusual spike as an anomaly.",
            exampleTr: "İzleme aracı olağandışı artışı bir anormallik olarak işaretledi."
          }
        ],
        usedInStoryMeaningIndex: 0
      }
    ],
    story: {
      title: "Midnight Lab Test",
      parts: [
        {
          partNumber: 1,
          textEn: "During overnight field trials, Liam noticed a sudden anomaly whenever sensor readings crossed a critical threshold. He ran a diagnostic check, updated the device firmware, and switched to a lighter wireless protocol to reduce latency and save bandwidth. After taking time to calibrate each node and verify the redundant backup link, the prototype proved fully scalable.",
          textTr: "Gece boyu süren saha testleri sırasında Liam, sensör okumaları kritik bir eşiği her aştığında ani bir anormallik fark etti. Arıza tespit kontrolü çalıştırdı, cihazın donanım yazılımını güncelledi ve gecikmeyi azaltıp bant genişliğinden tasarruf etmek için daha hafif bir kablosuz protokole geçti. Her düğümü kalibre etmeye ve yedekli bağlantıyı doğrulamaya zaman ayırdıktan sonra prototipin tamamen ölçeklenebilir olduğu kanıtlandı."
        }
      ],
      wordUsages: [
        {
          word: "anomaly",
          meaningSummary: "Anormallik / sapma (isim)",
          contextNote: "Sensör verilerindeki beklenmedik hatayı belirtmek için kullanıldı."
        },
        {
          word: "threshold",
          meaningSummary: "Eşik değeri (isim)",
          contextNote: "Sorunun tetiklendiği sınır noktası anlamında kullanıldı."
        },
        {
          word: "diagnostic",
          meaningSummary: "Arıza tespitine yönelik (sıfat)",
          contextNote: "Hatanın kaynağını bulmak için yapılan kontrolü nitelemek için kullanıldı."
        },
        {
          word: "firmware",
          meaningSummary: "Donanım yazılımı (isim)",
          contextNote: "Gömülü sistem üzerinde güncellenen yazılım anlamında kullanıldı."
        },
        {
          word: "protocol",
          meaningSummary: "İletişim protokolü (isim)",
          contextNote: "Veri aktarımı için seçilen haberleşme standardı anlamında kullanıldı."
        },
        {
          word: "latency",
          meaningSummary: "Gecikme süresi (isim)",
          contextNote: "İletişimde düşürülmek istenen zaman gecikmesi anlamında kullanıldı."
        },
        {
          word: "bandwidth",
          meaningSummary: "Bant genişliği (isim)",
          contextNote: "Korunmaya çalışılan veri aktarım kapasitesi anlamında kullanıldı."
        },
        {
          word: "calibrate",
          meaningSummary: "Kalibre etmek (fiil)",
          contextNote: "Sensörlerin doğru ölçüm yapması için yapılan ayar anlamında kullanıldı."
        },
        {
          word: "redundant",
          meaningSummary: "Yedekli (sıfat)",
          contextNote: "Sistem güvenliği için eklenen yedek hat anlamında kullanıldı."
        },
        {
          word: "scalable",
          meaningSummary: "Ölçeklenebilir (sıfat)",
          contextNote: "Sistemin büyümeye uygun hale gelmesini ifade etmek için kullanıldı."
        }
      ]
    },
    songs: [
      {
        title: "Harder, Better, Faster, Stronger",
        artist: "Daft Punk",
        lyricSnippet: "Work it, make it, do it, makes us...",
        reason: "Sistem optimizasyonu, mühendislik ve sürekli iyileştirme atmosferiyle örtüşmesi.",
        searchQuery: "Daft Punk Harder Better Faster Stronger lyrics"
      },
      {
        title: "Digital Love",
        artist: "Daft Punk",
        lyricSnippet: "Last night I had a dream about you...",
        reason: "Teknoloji ve gece laboratuvarı atmosferini tamamlaması.",
        searchQuery: "Daft Punk Digital Love lyrics"
      }
    ]
  },

  {
    id: "preset-c1-academic-critical",
    title: "Akademik İfade ve Eleştirel Düşünce",
    cefrLevel: "C1",
    theme: "Akademik Tartışma, Analiz ve Mantık",
    isCustom: false,
    words: [
      {
        word: "ambiguous",
        phonetic: "/æmˈbɪɡ.ju.əs/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Open to more than one interpretation; not having one obvious meaning.",
            definitionTr: "Belirsiz, muğlak, çok anlamlı",
            exampleEn: "The wording of the clause remained deliberately ambiguous.",
            exampleTr: "Maddenin ifadesi kasıtlı olarak muğlak bırakılmıştı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "corroborate",
        phonetic: "/kəˈrɒb.ə.reɪt/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To confirm or give support to a statement, theory, or finding.",
            definitionTr: "Doğrulamak, desteklemek, teyit etmek",
            exampleEn: "Independent experiments helped corroborate her initial hypothesis.",
            exampleTr: "Bağımsız deneyler ilk hipotezini doğrulamaya yardımcı oldu."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "scrutinize",
        phonetic: "/ˈskruː.tɪ.naɪz/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To examine or inspect closely and thoroughly.",
            definitionTr: "Didik didik incelemek, titizlikle irdelemek",
            exampleEn: "Reviewers will scrutinize every assumption in the paper.",
            exampleTr: "Hakemler makaledeki her varsayımı titizlikle inceleyecektir."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "pragmatic",
        phonetic: "/præɡˈmæt.ɪk/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Dealing with things sensibly and realistically rather than theoretically.",
            definitionTr: "Faydacı, gerçekçi, uygulamaya dönük",
            exampleEn: "They adopted a pragmatic approach to solving urban congestion.",
            exampleTr: "Şehir içi trafik sıkışıklığını çözmek için gerçekçi bir yaklaşım benimsediler."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "mitigate",
        phonetic: "/ˈmɪt.ɪ.ɡeɪt/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To make something less severe, serious, or painful.",
            definitionTr: "Hafifletmek, azaltmak, yatıştırmak",
            exampleEn: "Planting trees can help mitigate the urban heat island effect.",
            exampleTr: "Ağaç dikmek kentsel ısı adası etkisini hafifletmeye yardımcı olabilir."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "paradigm",
        phonetic: "/ˈpær.ə.daɪm/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A typical example, pattern, or conceptual framework of something.",
            definitionTr: "Paradigma, değerler dizisi, kavramsal çerçeve",
            exampleEn: "Renewable storage triggered a new paradigm in energy grids.",
            exampleTr: "Yenilenebilir depolama, enerji şebekelerinde yeni bir paradigma başlattı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "juxtapose",
        phonetic: "/ˌdʒʌk.stəˈpəʊz/",
        meanings: [
          {
            pos: "verb",
            definitionEn: "To place two contrasting things close together for comparison.",
            definitionTr: "Yan yana koymak, karşılaştırmak için bir araya getirmek",
            exampleEn: "The essay juxtaposes classical ethics with modern AI governance.",
            exampleTr: "Deneme, klasik etiği modern yapay zeka yönetişimiyle yan yana koyuyor."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "inherent",
        phonetic: "/ɪnˈher.ənt/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Existing in something as a permanent, essential, or characteristic attribute.",
            definitionTr: "Doğasında var olan, içkin, ayrılmaz",
            exampleEn: "Every statistical model carries an inherent margin of error.",
            exampleTr: "Her istatistiksel model doğasında var olan bir hata payı taşır."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "eloquent",
        phonetic: "/ˈel.ə.kwənt/",
        meanings: [
          {
            pos: "adjective",
            definitionEn: "Fluent, persuasive, and expressive in speaking or writing.",
            definitionTr: "Belagatli, akıcı ve ikna edici",
            exampleEn: "She delivered an eloquent defense of open scientific access.",
            exampleTr: "Açık bilimsel erişimi savunan akıcı ve ikna edici bir konuşma yaptı."
          }
        ],
        usedInStoryMeaningIndex: 0
      },
      {
        word: "caveat",
        phonetic: "/ˈkæv.i.æt/",
        meanings: [
          {
            pos: "noun",
            definitionEn: "A warning or condition attached to an agreement or statement.",
            definitionTr: "Şerh, uyarı, çekince",
            exampleEn: "The conclusion holds true, with one important caveat regarding sample size.",
            exampleTr: "Örneklem büyüklüğüne dair önemli bir şerhle birlikte bu sonuç geçerlidir."
          }
        ],
        usedInStoryMeaningIndex: 0
      }
    ],
    story: {
      title: "The Symposium Debate",
      parts: [
        {
          partNumber: 1,
          textEn: "At the annual symposium, Dr. Vance began to scrutinize an ambiguous policy draft that threatened to overturn the prevailing paradigm. In an eloquent address, she chose to juxtapose historical failures with recent field data to corroborate her critique. While acknowledging the inherent risks, she proposed a pragmatic reform to mitigate unintended harm, adding one final caveat about long-term oversight.",
          textTr: "Yıllık sempozyumda Dr. Vance, mevcut paradigmayı altüst etme tehdidi taşıyan muğlak bir politika taslağını titizlikle irdelemeye başladı. Akıcı ve ikna edici bir konuşmada, eleştirisini doğrulamak amacıyla tarihsel başarısızlıkları güncel saha verileriyle yan yana koymayı seçti. Doğasında var olan riskleri kabul etmekle birlikte, istenmeyen zararları hafifletmek için gerçekçi bir reform önerdi ve uzun vadeli denetime dair son bir şerh düştü."
        }
      ],
      wordUsages: [
        {
          word: "scrutinize",
          meaningSummary: "Titizlikle irdelemek (fiil)",
          contextNote: "Taslağın eleştirel biçimde incelenmesini anlatmak için kullanıldı."
        },
        {
          word: "ambiguous",
          meaningSummary: "Muğlak / belirsiz (sıfat)",
          contextNote: "Politika metnindeki yoruma açık ifadeyi tanımlamak için kullanıldı."
        },
        {
          word: "paradigm",
          meaningSummary: "Paradigma / çerçeve (isim)",
          contextNote: "Alışılmış düşünce ve uygulama düzenini ifade etmek için kullanıldı."
        },
        {
          word: "eloquent",
          meaningSummary: "Akıcı ve ikna edici (sıfat)",
          contextNote: "Konuşmacının hitabet gücünü vurgulamak için kullanıldı."
        },
        {
          word: "juxtapose",
          meaningSummary: "Yan yana koymak (fiil)",
          contextNote: "Geçmiş ve güncel verilerin karşılaştırılmasını göstermek için kullanıldı."
        },
        {
          word: "corroborate",
          meaningSummary: "Doğrulamak / desteklemek (fiil)",
          contextNote: "Eleştirinin kanıtlarla güçlendirilmesini belirtmek için kullanıldı."
        },
        {
          word: "inherent",
          meaningSummary: "Doğasında var olan (sıfat)",
          contextNote: "Sürecin ayrılmaz parçası olan riskleri tanımlamak için kullanıldı."
        },
        {
          word: "pragmatic",
          meaningSummary: "Gerçekçi / uygulamaya dönük (sıfat)",
          contextNote: "Önerilen çözümün pratik niteliğini vurgulamak için kullanıldı."
        },
        {
          word: "mitigate",
          meaningSummary: "Hafifletmek (fiil)",
          contextNote: "Olası zararların azaltılmasını ifade etmek için kullanıldı."
        },
        {
          word: "caveat",
          meaningSummary: "Şerh / uyarı (isim)",
          contextNote: "Önerinin sonuna eklenen önemli koşulu belirtmek için kullanıldı."
        }
      ]
    },
    songs: [
      {
        title: "Sound of Silence",
        artist: "Simon & Garfunkel",
        lyricSnippet: "People talking without speaking, people hearing without listening...",
        reason: "İletişim, eleştirel bakış ve anlam arayışı temasıyla paralellik kurması.",
        searchQuery: "Simon and Garfunkel The Sound of Silence lyrics"
      },
      {
        title: "Changes",
        artist: "David Bowie",
        lyricSnippet: "Turn and face the strange...",
        reason: "Paradigma değişimi ve yerleşik kalıpları sorgulama fikrini desteklemesi.",
        searchQuery: "David Bowie Changes lyrics"
      }
    ]
  }
];