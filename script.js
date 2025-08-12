document.addEventListener('DOMContentLoaded', () => {
    // --- Data for Chapter 17: Information and Communication Technology ---
    const questions_data = [
        {"question": "In computer terminology, what does 'information' mean?", "urdu_question": "کمپیوٹر کی اصطلاح میں 'انفارمیشن' کا کیا مطلب ہے؟", "options": [["any data", "کوئی بھی ڈیٹا"], ["raw data", "خام ڈیٹا"], ["processed data", "پروسیس شدہ ڈیٹا"], ["large data", "بڑا ڈیٹا"]], "answer": "processed data"},
        {"question": "Which is the most suitable means for reliable continuous communication with an orbiting satellite?", "urdu_question": "مدار میں گردش کرتے سیٹلائٹ کے ساتھ قابل اعتماد مسلسل مواصلات کا سب سے موزوں ذریعہ کیا ہے؟", "options": [["microwaves", "مائیکرو ویوز"], ["radiowaves", "ریڈیو ویوز"], ["sound waves", "صوتی لہریں"], ["any light wave", "کوئی بھی روشنی کی لہر"]], "answer": "microwaves"},
        {"question": "What are the basic operations performed by a computer?", "urdu_question": "کمپیوٹر کے ذریعے انجام دیے جانے والے بنیادی آپریشنز کیا ہیں؟", "options": [["arithmetic operations", "حسابی آپریشنز"], ["non-arithmetic operations", "غیر حسابی آپریشنز"], ["logical operations", "منطقی آپریشنز"], ["both (a) and (c)", "دونوں (a) اور (c)"]], "answer": "both (a) and (c)"},
        {"question": "The 'brain' of any computer system is the:", "urdu_question": "کسی بھی کمپیوٹر سسٹم کا 'دماغ' کہلاتا ہے:", "options": [["monitor", "مانیٹر"], ["memory", "میموری"], ["CPU", "سی پی یو"], ["control unit", "کنٹرول یونٹ"]], "answer": "CPU"},
        {"question": "Which of the following is NOT a processing activity?", "urdu_question": "درج ذیل میں سے کون سی سرگرمی پروسیسنگ نہیں ہے؟", "options": [["arranging", "ترتیب دینا"], ["manipulating", "ہیرا پھیری کرنا"], ["calculating", "حساب لگانا"], ["gathering", "جمع کرنا"]], "answer": "gathering"},
        {"question": "From which of the following can we get information about almost everything?", "urdu_question": "درج ذیل میں سے کس سے ہم تقریباً ہر چیز کے بارے میں معلومات حاصل کر سکتے ہیں؟", "options": [["book", "کتاب"], ["teacher", "استاد"], ["computer", "کمپیوٹر"], ["internet", "انٹرنیٹ"]], "answer": "internet"},
        {"question": "What does the term 'e-mail' stand for?", "urdu_question": "'ای-میل' کی اصطلاح کا کیا مطلب ہے؟", "options": [["emergency mail", "ایمرجنسی میل"], ["electronic mail", "الیکٹرانک میل"], ["extra mail", "اضافی میل"], ["external mail", "بیرونی میل"]], "answer": "electronic mail"},
        {"question": "The scientific method to store, arrange, and communicate information is:", "urdu_question": "معلومات کو ذخیرہ کرنے، ترتیب دینے اور دوسروں تک پہنچانے کا سائنسی طریقہ کہلاتا ہے:", "options": [["Telecommunication", "ٹیلی کمیونیکیشن"], ["Information Technology", "انفارمیشن ٹیکنالوجی"], ["Data Processing", "ڈیٹا پروسیسنگ"], ["Broadcasting", "براڈکاسٹنگ"]], "answer": "Information Technology"},
        {"question": "Which component of CBIS refers to the computer's machinery?", "urdu_question": "CBIS کا کون سا جزو کمپیوٹر کی مشینری سے تعلق رکھتا ہے؟", "options": [["Software", "سافٹ ویئر"], ["Hardware", "ہارڈ ویئر"], ["Data", "ڈیٹا"], ["Procedures", "پروسیجرز"]], "answer": "Hardware"},
        {"question": "RAM is a type of:", "urdu_question": "ریم (RAM) کس کی ایک قسم ہے؟", "options": [["Primary memory", "پرائمری میموری"], ["Secondary memory", "سیکنڈری میموری"], ["Storage device", "اسٹوریج ڈیوائس"], ["Optical device", "آپٹیکل ڈیوائس"]], "answer": "Primary memory"},
        {"question": "Information is transmitted through optical fibers in the form of:", "urdu_question": "آپٹیکل فائبر کے ذریعے معلومات کس شکل میں منتقل کی جاتی ہیں؟", "options": [["Electrical signals", "برقی سگنل"], ["Radiowaves", "ریڈیو ویوز"], ["Light signals", "روشنی کے سگنل"], ["Sound waves", "صوتی لہریں"]], "answer": "Light signals"},
        {"question": "A fax machine is used to send:", "urdu_question": "فیکس مشین کیا بھیجنے کے لیے استعمال ہوتی ہے؟", "options": [["Voice messages", "صوتی پیغامات"], ["Copies of documents", "دستاویزات کی کاپیاں"], ["Video calls", "ویڈیو کالز"], ["Text messages", "ٹیکسٹ پیغامات"]], "answer": "Copies of documents"},
        {"question": "A cell phone is a type of:", "urdu_question": "سیل فون کس کی ایک قسم ہے؟", "options": [["One-way radio", "یک طرفہ ریڈیو"], ["Two-way radio", "دو طرفہ ریڈیو"], ["Landline telephone", "لینڈ لائن ٹیلی فون"], ["Satellite", "سیٹلائٹ"]], "answer": "Two-way radio"},
        {"question": "A device designed to store information in a computer is called a:", "urdu_question": "کمپیوٹر میں معلومات کو ذخیرہ کرنے کے لیے ڈیزائن کردہ آلہ کہلاتا ہے:", "options": [["Processor", "پروسیسر"], ["Monitor", "مانیٹر"], ["Storage device", "اسٹوریج ڈیوائس"], ["Modem", "موڈیم"]], "answer": "Storage device"},
        {"question": "Which of these is a secondary storage device?", "urdu_question": "ان میں سے کون سا سیکنڈری اسٹوریج ڈیوائس ہے؟", "options": [["RAM", "ریم"], ["ROM", "روم"], ["Hard Disk", "ہارڈ ڈسک"], ["Cache Memory", "کیش میموری"]], "answer": "Hard Disk"},
        {"question": "A Compact Disc (CD) uses what technology to store data?", "urdu_question": "ایک کمپیکٹ ڈسک (CD) ڈیٹا کو ذخیرہ کرنے کے لیے کون سی ٹیکنالوجی استعمال کرتی ہے؟", "options": [["Magnetism", "مقناطیسیت"], ["Electronics", "الیکٹرانکس"], ["Laser", "لیزر"], ["Gravity", "کشش ثقل"]], "answer": "Laser"},
        {"question": "The use of a computer to write letters, articles, or books is called:", "urdu_question": "خطوط، مضامین، یا کتابیں لکھنے کے لیے کمپیوٹر کا استعمال کہلاتا ہے:", "options": [["Data management", "ڈیٹا مینجمنٹ"], ["Word processing", "ورڈ پروسیسنگ"], ["Web browsing", "ویب براؤزنگ"], ["E-mailing", "ای میلنگ"]], "answer": "Word processing"},
        {"question": "A network of computer networks that spreads across the globe is:", "urdu_question": "کمپیوٹر نیٹ ورکس کا ایک نیٹ ورک جو پوری دنیا میں پھیلا ہوا ہے:", "options": [["LAN", "لین"], ["WAN", "وین"], ["Internet", "انٹرنیٹ"], ["Intranet", "انٹرانیٹ"]], "answer": "Internet"},
        {"question": "An application that provides a window to the Web is called a:", "urdu_question": "ایک ایسی ایپلی کیشن جو ویب کے لیے ونڈو فراہم کرتی ہے، کہلاتی ہے:", "options": [["Browser", "براؤزر"], ["Search engine", "سرچ انجن"], ["Operating system", "آپریٹنگ سسٹم"], ["Word processor", "ورڈ پروسیسر"]], "answer": "Browser"},
        {"question": "The illegal duplication of copyright material like software is called:", "urdu_question": "سافٹ ویئر جیسے کاپی رائٹ مواد کی غیر قانونی نقل کہلاتی ہے:", "options": [["Hacking", "ہیکنگ"], ["Piracy", "پائریسی"], ["Cracking", "کریکنگ"], ["Phishing", "فشنگ"]], "answer": "Piracy"},
        {"question": "Which of these is a component of a communication system?", "urdu_question": "ان میں سے کون سا مواصلاتی نظام کا ایک جزو ہے؟", "options": [["Transmitter", "ٹرانسمیٹر"], ["Receiver", "رسیور"], ["Transmission channel", "ٹرانسمیشن چینل"], ["All of the above", "مندرجہ بالا تمام"]], "answer": "All of the above"},
        {"question": "What does ROM stand for?", "urdu_question": "ROM کا کیا مطلب ہے؟", "options": [["Read Only Memory", "ریڈ اونلی میموری"], ["Random Only Memory", "رینڈم اونلی میموری"], ["Read Once Memory", "ریڈ ونس میموری"], ["Rapid Online Memory", "ریپڈ آن لائن میموری"]], "answer": "Read Only Memory"},
        {"question": "A flash drive is a type of:", "urdu_question": "فلیش ڈرائیو کس کی ایک قسم ہے؟", "options": [["Magnetic storage", "مقناطیسی اسٹوریج"], ["Optical storage", "آپٹیکل اسٹوریج"], ["Electronic storage (IC based)", "الیکٹرانک اسٹوریج (IC پر مبنی)"], ["Primary memory", "پرائمری میموری"]], "answer": "Electronic storage (IC based)"},
        {"question": "The physical parts of a computer are called:", "urdu_question": "کمپیوٹر کے طبعی حصوں کو کیا کہتے ہیں؟", "options": [["Software", "سافٹ ویئر"], ["Hardware", "ہارڈ ویئر"], ["Firmware", "فرم ویئر"], ["Data", "ڈیٹا"]], "answer": "Hardware"},
        {"question": "Which of these is NOT an example of a web browser?", "urdu_question": "ان میں سے کون سا ویب براؤزر کی مثال نہیں ہے؟", "options": [["Google Chrome", "گوگل کروم"], ["Mozilla Firefox", "موزیلا فائر فاکس"], ["Microsoft Word", "مائیکروسافٹ ورڈ"], ["Opera", "اوپیرا"]], "answer": "Microsoft Word"},
        {"question": "1 kilobyte (KB) is equal to:", "urdu_question": "1 کلو بائٹ (KB) کس کے برابر ہے؟", "options": [["1000 bytes", "1000 بائٹس"], ["1024 bytes", "1024 بائٹس"], ["100 bytes", "100 بائٹس"], ["1 million bytes", "1 ملین بائٹس"]], "answer": "1024 bytes"},
        {"question": "The instructions that tell the hardware what to do are called:", "urdu_question": "وہ ہدایات جو ہارڈ ویئر کو بتاتی ہیں کہ کیا کرنا ہے، کہلاتی ہیں:", "options": [["Data", "ڈیٹا"], ["Software", "سافٹ ویئر"], ["Hardware", "ہارڈ ویئر"], ["Information", "انفارمیشن"]], "answer": "Software"},
        {"question": "A telephone mouthpiece converts sound waves into:", "urdu_question": "ٹیلی فون کا ماؤتھ پیس صوتی لہروں کو کس میں تبدیل کرتا ہے؟", "options": [["Light signals", "روشنی کے سگنل"], ["Radiowaves", "ریڈیو ویوز"], ["Electrical signals", "برقی سگنل"], ["Digital data", "ڈیجیٹل ڈیٹا"]], "answer": "Electrical signals"},
        {"question": "Which device scans a page and converts it into electronic signals?", "urdu_question": "کون سا آلہ ایک صفحے کو اسکین کرکے اسے الیکٹرانک سگنلز میں تبدیل کرتا ہے؟", "options": [["Cell Phone", "سیل فون"], ["Fax Machine", "فیکس مشین"], ["Photo Phone", "فوٹو فون"], ["Computer Monitor", "کمپیوٹر مانیٹر"]], "answer": "Fax Machine"},
        {"question": "Unauthorized access to computer systems is called:", "urdu_question": "کمپیوٹر سسٹمز تک غیر مجاز رسائی کہلاتی ہے:", "options": [["Piracy", "پائریسی"], ["Hacking", "ہیکنگ"], ["Browsing", "براؤزنگ"], ["Processing", "پروسیسنگ"]], "answer": "Hacking"},
        {"question": "ICT stands for:", "urdu_question": "ICT کا کیا مطلب ہے؟", "options": [["Information and Computer Technology", "انفارمیشن اینڈ کمپیوٹر ٹیکنالوجی"], ["Internet and Communication Technology", "انٹرنیٹ اینڈ کمیونیکیشن ٹیکنالوجی"], ["Information and Communication Technology", "انفارمیشن اینڈ کمیونیکیشن ٹیکنالوجی"], ["Internet and Computer Tools", "انٹرنیٹ اینڈ کمپیوٹر ٹولز"]], "answer": "Information and Communication Technology"},
        {"question": "A floppy disk is a type of:", "urdu_question": "فلاپی ڈسک کس کی ایک قسم ہے؟", "options": [["Magnetic storage", "مقناطیسی اسٹوریج"], ["Optical storage", "آپٹیکل اسٹوریج"], ["Electronic storage", "الیکٹرانک اسٹوریج"], ["Primary memory", "پرائمری میموری"]], "answer": "Magnetic storage"},
        {"question": "The medium that sends a signal from source to destination is the:", "urdu_question": "وہ ذریعہ جو سگنل کو منبع سے منزل تک بھیجتا ہے، کہلاتا ہے:", "options": [["Transmitter", "ٹرانسمیٹر"], ["Receiver", "رسیور"], ["Transducer", "ٹرانسڈیوسر"], ["Transmission channel", "ٹرانسمیشن چینل"]], "answer": "Transmission channel"},
        {"question": "Which of these is a primary memory?", "urdu_question": "ان میں سے کون سی پرائمری میموری ہے؟", "options": [["CD", "سی ڈی"], ["DVD", "ڈی وی ڈی"], ["RAM", "ریم"], ["Flash Drive", "فلیش ڈرائیو"]], "answer": "RAM"},
        {"question": "The brain of the computer, a tiny rectangular chip, is the:", "urdu_question": "کمپیوٹر کا دماغ، ایک چھوٹی مستطیل چپ، ہے:", "options": [["RAM", "ریم"], ["Hard Disk", "ہارڈ ڈسک"], ["Microprocessor", "مائیکروپروسیسر"], ["Motherboard", "مدر بورڈ"]], "answer": "Microprocessor"},
        {"question": "The term for sending messages instantly to far-off places is:", "urdu_question": "دور دراز مقامات پر فوری طور پر پیغامات بھیجنے کی اصطلاح ہے:", "options": [["Information Technology", "انفارمیشن ٹیکنالوجی"], ["Telecommunication", "ٹیلی کمیونیکیشن"], ["Data Storage", "ڈیٹا اسٹوریج"], ["Networking", "نیٹ ورکنگ"]], "answer": "Telecommunication"},
        {"question": "Which of these is NOT an information storage device?", "urdu_question": "ان میں سے کون سا انفارمیشن اسٹوریج ڈیوائس نہیں ہے؟", "options": [["Compact Disc", "کمپیکٹ ڈسک"], ["Flash Drive", "فلیش ڈرائیو"], ["CPU", "سی پی یو"], ["Hard Disk", "ہارڈ ڈسک"]], "answer": "CPU"},
        {"question": "Data on a CD is stored as microscopic pits and:", "urdu_question": "CD پر ڈیٹا خوردبینی گڑھوں اور کس شکل میں ذخیرہ ہوتا ہے؟", "options": [["Valleys", "وادیاں"], ["Hills", "پہاڑیاں"], ["Lands", "لینڈز"], ["Tracks", "ٹریکس"]], "answer": "Lands"},
        {"question": "Which of these devices was invented by Alexander Graham Bell?", "urdu_question": "ان میں سے کون سا آلہ الیگزینڈر گراہم بیل نے ایجاد کیا تھا؟", "options": [["Radio", "ریڈیو"], ["Computer", "کمپیوٹر"], ["Telephone", "ٹیلی فون"], ["Fax machine", "فیکس مشین"]], "answer": "Telephone"},
        {"question": "The process of collecting and storing information for a specific purpose is:", "urdu_question": "کسی خاص مقصد کے لیے معلومات کو جمع اور ذخیرہ کرنے کا عمل ہے:", "options": [["Word processing", "ورڈ پروسیسنگ"], ["Data managing", "ڈیٹا مینجنگ"], ["Web browsing", "ویب براؤزنگ"], ["E-mail", "ای-میل"]], "answer": "Data managing"},
        {"question": "A byte is equal to:", "urdu_question": "ایک بائٹ کس کے برابر ہے؟", "options": [["4 bits", "4 بٹس"], ["8 bits", "8 بٹس"], ["16 bits", "16 بٹس"], ["1024 bits", "1024 بٹس"]], "answer": "8 bits"},
        {"question": "The part of a telephone you speak into is the:", "urdu_question": "ٹیلی فون کا وہ حصہ جس میں آپ بولتے ہیں، کہلاتا ہے:", "options": [["Receiver", "رسیور"], ["Earpiece", "ایئر پیس"], ["Mouthpiece", "ماؤتھ پیس"], ["Dial", "ڈائل"]], "answer": "Mouthpiece"},
        {"question": "Modern cell phones operate using:", "urdu_question": "جدید سیل فون کس کا استعمال کرتے ہوئے کام کرتے ہیں؟", "options": [["Light waves", "روشنی کی لہریں"], ["Sound waves", "صوتی لہریں"], ["Water waves", "پانی کی لہریں"], ["Radiowaves", "ریڈیو ویوز"]], "answer": "Radiowaves"},
        {"question": "Which storage device is rigid and spins rapidly inside the computer?", "urdu_question": "کون سا اسٹوریج ڈیوائس سخت ہوتا ہے اور کمپیوٹر کے اندر تیزی سے گھومتا ہے؟", "options": [["Floppy disk", "فلاپی ڈسک"], ["CD-ROM", "سی ڈی-روم"], ["Hard disk", "ہارڈ ڈسک"], ["Flash drive", "فلیش ڈرائیو"]], "answer": "Hard disk"},
        {"question": "Windows and Linux are examples of:", "urdu_question": "ونڈوز اور لینکس کس کی مثالیں ہیں؟", "options": [["Hardware", "ہارڈ ویئر"], ["Application Software", "ایپلی کیشن سافٹ ویئر"], ["Operating System", "آپریٹنگ سسٹم"], ["Storage Devices", "اسٹوریج ڈیوائسز"]], "answer": "Operating System"},
        {"question": "Which device is a blend of a radio transmitter and receiver?", "urdu_question": "کون سا آلہ ریڈیو ٹرانسمیٹر اور رسیور کا مرکب ہے؟", "options": [["Fax Machine", "فیکس مشین"], ["Cell Phone", "سیل فون"], ["Computer", "کمپیوٹر"], ["Hard Disk", "ہارڈ ڈسک"]], "answer": "Cell Phone"},
        {"question": "The component of CBIS that includes users is:", "urdu_question": "CBIS کا وہ جزو جس میں صارفین شامل ہیں:", "options": [["Hardware", "ہارڈ ویئر"], ["Software", "سافٹ ویئر"], ["Data", "ڈیٹا"], ["People", "لوگ"]], "answer": "People"},
        {"question": "What is used in a telephone's earpiece to create sound?", "urdu_question": "ٹیلی فون کے ایئر پیس میں آواز پیدا کرنے کے لیے کیا استعمال ہوتا ہے؟", "options": [["An optical fiber", "ایک آپٹیکل فائبر"], ["An electromagnet", "ایک برقی مقناطیس"], ["A laser beam", "ایک لیزر بیم"], ["A microphone", "ایک مائیکروفون"]], "answer": "An electromagnet"},
        {"question": "Which technology allows for very high data rates over long distances?", "urdu_question": "کون سی ٹیکنالوجی طویل فاصلوں پر بہت تیز ڈیٹا کی شرح کی اجازت دیتی ہے؟", "options": [["Copper wires", "تانبے کی تاریں"], ["Optical fibers", "آپٹیکل فائبرز"], ["Coaxial cables", "کواکسیئل کیبلز"], ["Radiowaves", "ریڈیو ویوز"]], "answer": "Optical fibers"},
        {"question": "What does a barcode scanner use to read the code?", "urdu_question": "بارکوڈ اسکینر کوڈ کو پڑھنے کے لیے کیا استعمال کرتا ہے؟", "options": [["A magnetic field", "ایک مقناطیسی فیلڈ"], ["A sound wave", "ایک صوتی لہر"], ["A laser beam", "ایک لیزر بیم"], ["An electric current", "ایک برقی رو"]], "answer": "A laser beam"},
        {"question": "1 megabyte (MB) is approximately:", "urdu_question": "1 میگا بائٹ (MB) تقریباً ہے:", "options": [["One thousand bytes", "ایک ہزار بائٹس"], ["One million bytes", "دس لاکھ بائٹس"], ["One billion bytes", "ایک ارب بائٹس"], ["One trillion bytes", "ایک کھرب بائٹس"]], "answer": "One million bytes"},
        {"question": "The set of rules and instructions for using an information system are:", "urdu_question": "انفارمیشن سسٹم کو استعمال کرنے کے قواعد و ہدایات کا مجموعہ کہلاتا ہے:", "options": [["Hardware", "ہارڈ ویئر"], ["Software", "سافٹ ویئر"], ["Data", "ڈیٹا"], ["Procedures", "پروسیجرز"]], "answer": "Procedures"},
        {"question": "RAM is considered 'volatile' memory because:", "urdu_question": "ریم کو 'غیر مستحکم' میموری سمجھا جاتا ہے کیونکہ:", "options": [["It is very fast", "یہ بہت تیز ہے"], ["It is permanent", "یہ مستقل ہے"], ["It is lost when power is turned off", "پاور آف ہونے پر یہ ختم ہو جاتی ہے"], ["It cannot be changed", "اسے تبدیل نہیں کیا جا سکتا"]], "answer": "It is lost when power is turned off"},
        {"question": "Which device processes an input signal for transmission?", "urdu_question": "کون سا آلہ ٹرانسمیشن کے لیے ان پٹ سگنل پر کارروائی کرتا ہے؟", "options": [["Receiver", "رسیور"], ["Transmitter", "ٹرانسمیٹر"], ["Transmission Channel", "ٹرانسمیشن چینل"], ["Destination", "منزل"]], "answer": "Transmitter"},
        {"question": "What is the primary advantage of e-mail?", "urdu_question": "ای-میل کا بنیادی فائدہ کیا ہے؟", "options": [["It is expensive", "یہ مہنگا ہے"], ["It is slow", "یہ سست ہے"], ["It is fast and reliable", "یہ تیز اور قابل اعتماد ہے"], ["It can only send text", "یہ صرف متن بھیج سکتا ہے"]], "answer": "It is fast and reliable"},
        {"question": "In a CD, the absence of a pit is called a:", "urdu_question": "ایک CD میں، گڑھے کی عدم موجودگی کو کہتے ہیں:", "options": [["Track", "ٹریک"], ["Sector", "سیکٹر"], ["Land", "لینڈ"], ["Valley", "وادی"]], "answer": "Land"},
        {"question": "A DVD can store significantly more data than a:", "urdu_question": "ایک DVD کس کے مقابلے میں نمایاں طور پر زیادہ ڈیٹا ذخیرہ کر سکتی ہے؟", "options": [["Hard Disk", "ہارڈ ڈسک"], ["Flash Drive", "فلیش ڈرائیو"], ["CD", "سی ڈی"], ["Blu-ray Disc", "بلو-رے ڈسک"]], "answer": "CD"},
        {"question": "Which of these is used for weather forecasting?", "urdu_question": "موسم کی پیش گوئی کے لیے ان میں سے کیا استعمال ہوتا ہے؟", "options": [["Telephones", "ٹیلی فون"], ["Fax machines", "فیکس مشینیں"], ["Computers", "کمپیوٹرز"], ["Radios", "ریڈیوز"]], "answer": "Computers"},
        {"question": "Which part of a cell phone network is responsible for directing calls?", "urdu_question": "سیل فون نیٹ ورک کا کون سا حصہ کالز کو ہدایت دینے کا ذمہ دار ہے؟", "options": [["Base Station (BS)", "بیس اسٹیشن (BS)"], ["The Cell Phone", "سیل فون"], ["Mobile Switching Centre (MSC)", "موبائل سوئچنگ سینٹر (MSC)"], ["The antenna", "اینٹینا"]], "answer": "Mobile Switching Centre (MSC)"}
    ];

    // --- State Variables ---
    let shuffledQuestions = [];
    let currentQuestionIndex = 0;
    let currentOptions = [];
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let timerId = null;

    // --- DOM Elements ---
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const nameEntry = document.getElementById('name-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeLabel = document.getElementById('welcome-label');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = Array.from(optionsContainer.getElementsByClassName('option-btn'));
    const feedbackLabel = document.getElementById('feedback-label');
    
    const viewRecordBtn = document.getElementById('view-record-btn');
    const recordModal = document.getElementById('record-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const printRecordBtn = document.getElementById('print-record-btn');

    // --- Event Listeners ---
    startQuizBtn.addEventListener('click', startQuiz);
    optionButtons.forEach((button, index) => {
        button.addEventListener('click', () => checkAnswer(index));
    });
    viewRecordBtn.addEventListener('click', showRecordWindow);
    closeModalBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);

    // --- Functions ---
    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (!userName || !phoneNumber) {
            alert("Please enter both your name and phone number.");
            return;
        }

        if (!/^\d+$/.test(phoneNumber)) {
            alert("Phone number must contain only digits (0-9).");
            return;
        }

        shuffledQuestions = [...questions_data].sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        
        welcomeLabel.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        loginScreen.classList.remove('active');
        quizScreen.classList.add('active');
        
        displayQuestion();
    }

    function displayQuestion() {
        feedbackLabel.textContent = '';
        optionButtons.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'wrong');
        });

        if (currentQuestionIndex < shuffledQuestions.length) {
            const qData = shuffledQuestions[currentQuestionIndex];
            progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
            questionEng.textContent = qData.question;
            questionUrdu.textContent = qData.urdu_question;

            currentOptions = [...qData.options].sort(() => Math.random() - 0.5);
            
            optionButtons.forEach((button, i) => {
                const optionTuple = currentOptions[i];
                button.textContent = `${optionTuple[0]}      (${optionTuple[1]})`;
            });
        } else {
            showFinalResults();
        }
    }

    function checkAnswer(selectedIndex) {
        clearTimeout(timerId);
        optionButtons.forEach(btn => btn.disabled = true);

        const selectedEngOpt = currentOptions[selectedIndex][0];
        const correctAns = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedEngOpt === correctAns) {
            score += 5;
            correctAnswersCount++;
            optionButtons[selectedIndex].classList.add('correct');
            feedbackLabel.textContent = 'Correct!';
            feedbackLabel.style.color = 'var(--color-correct)';
        } else {
            incorrectAnswersCount++;
            optionButtons[selectedIndex].classList.add('wrong');
            feedbackLabel.textContent = `Wrong!`;
            feedbackLabel.style.color = 'var(--color-wrong)';

            const correctIndex = currentOptions.findIndex(opt => opt[0] === correctAns);
            if (correctIndex !== -1) {
                setTimeout(() => {
                    optionButtons[correctIndex].classList.add('correct');
                }, 500);
            }
        }
        
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQs = shuffledQuestions.length;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalQs * 5}\n` +
                        `کیا آپ مین مینو پر واپس جانا چاہتے ہیں؟ (Do you want to return to the main menu?)`;
        
        if (confirm(message)) {
            loginScreen.classList.add('active');
            quizScreen.classList.remove('active');
        } else {
            viewRecordBtn.style.display = 'block';
        }
    }

    function showRecordWindow() {
        const totalQuestionsAttempted = correctAnswersCount + incorrectAnswersCount;
        const percentageScore = totalQuestionsAttempted > 0 ? (correctAnswersCount / totalQuestionsAttempted) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${totalQuestionsAttempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Total Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage: ${percentageScore.toFixed(2)}%`;
        
        recordModal.style.display = 'flex';
    }

    function printRecord() {
        const printContent = document.querySelector('.modal-content').cloneNode(true);
        printContent.querySelector('.modal-buttons').remove();
        
        const printWindow = window.open('', '', 'height=500,width=500');
        printWindow.document.write('<html><head><title>Player Record</title>');
        printWindow.document.write('<style> body { text-align: center; font-family: Arial; } .correct-text { color: green; } .wrong-text { color: red; } </style>');
        printWindow.document.write('</head><body>');
        printWindow.document.write(printContent.innerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    }
});