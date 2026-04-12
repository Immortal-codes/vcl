// const mockBooks: Book[] = [
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//         language: "English",
//         image: bhaktiShastriImg,
//         summary: "A practical guide to implementing the principles of Krishna consciousness in daily life. It covers the basics of chanting, spiritual diet, and associating with devotees."
//     },
//     {
//         id: "2",
//         title: "A Second Chance",
//         price: 53,
//         language: "English",
//         image: wisdomImg,
//         summary: "The story of Ajamila from the Srimad Bhagavatam, illustrating the profound power of the holy name and the Lord's boundless mercy for a fallen soul."
//     },
//     {
//         id: "3",
//         title: "Basics of Bhagavad Gita",
//         price: 154,
//         language: "English",
//         image: kidsImg,
//         summary: "Unravel the philosophy of life and the spiritual essence of the Bhagavad Gita in a simplified and systematic manner with this introductory guide. Succinct text coupled with basic diagrams illustrates abstruse concepts such as the soul, karma, destiny, God, Yoga."
//     },
//     {
//         id: "4",
//         title: "Beyond Birth & Death",
//         price: 28,
//         language: "English",
//         image: mahabharataImg,
//         summary: "An illuminating study exploring the journey of the soul, reincarnation, and how to transcend the cycle of repeated birth and death."
//     },
//     {
//         id: "5",
//         title: "अध्यात्म और २१ वीं सदी",
//         price: 27,
//         language: "Hindi",
//         image: dasaMulaImg,
//         summary: "२१वीं सदी में आध्यात्मिकता का महत्व और जीवन को संतुलित करने के व्यावहारिक तरीके इस पुस्तक में विस्तार से समझाए गए हैं।"
//     },
//     {
//         id: "6",
//         title: "अन्य ग्रहों की सुगम यात्रा",
//         price: 28,
//         language: "Hindi",
//         image: nectarEnImg,
//         summary: "ऐसा कहा गया है कि पूर्ण योगी, मृत्यु के समय अपना शरीर छोड़कर मन की गति से भौतिक ब्रह्माण्ड की सीमाओं के पार, अतिदूर के प्रतिपदार्थमय ग्रहों तक यात्रा कर सकता है। सूक्ष्म आध्यात्मिक शक्ति का उपयोग कर आप दूसरे लोकों तक यात्रा करके श्रीभगवान् की शक्ति का चमत्कार देख सकते हैं।"
//     },
//     {
//         id: "7",
//         title: "आत्म-साक्षात्कार का विज्ञान",
//         price: 111,
//         language: "Hindi",
//         image: bhaktiShastriImg,
//         summary: "आत्मा के रहस्यों को प्रकाशित करता है। यहाँ पर आत्म-साक्षात्कार के विज्ञान के विश्व के सबसे प्रसिद्ध शिक्षक निम्नलिखित विषयों की चर्चा करते हैं : ध्यान, योग, कर्म के नियम से मुक्ति पाना और परम चेतना प्राप्त करना।"
//     },
//     {
//         id: "8",
//         title: "आत्मा का प्रवास",
//         price: 94,
//         language: "Hindi",
//         image: wisdomImg,
//         summary: "आत्मा के शरीर त्यागने और नए शरीर धारण करने की प्रक्रिया का आध्यात्मिक दृष्टिकोण से विस्तृत वर्णन।"
//     },
//     {
//         id: "1",
//         title: "A Beginner's Guide To Krsna Consciousness",
//         price: 31,
//     }]