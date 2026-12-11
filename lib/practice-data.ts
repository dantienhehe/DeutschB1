export type ChoiceQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type ReadingGroup = {
  id: string;
  part: string;
  title: string;
  instructions: string;
  text: string;
  questions: ChoiceQuestion[];
};

export type ListeningGroup = {
  id: string;
  part: string;
  title: string;
  instructions: string;
  script: string;
  questions: ChoiceQuestion[];
};

export const readingGroups: ReadingGroup[] = [
  {
    id: "r1", part: "Teil 1", title: "Ein neues Fahrrad für den Arbeitsweg",
    instructions: "Đọc bài đăng trên diễn đàn và chọn ý phù hợp nhất.",
    text: "Seit drei Monaten fahre ich mit dem Fahrrad zur Arbeit. Früher habe ich jeden Morgen fast vierzig Minuten im Stau gestanden. Jetzt brauche ich nur noch fünfundzwanzig Minuten und komme viel entspannter im Büro an. Am Anfang hatte ich Angst vor dem Verkehr, deshalb fahre ich meistens auf dem Radweg durch den Park. Bei Regen nehme ich weiterhin den Bus. Mein Arbeitgeber hat im Innenhof sogar einen sicheren Fahrradständer aufgestellt. Das hat mich besonders gefreut. Ein kleiner Nachteil ist, dass ich im Winter sehr früh aufstehen muss, weil es morgens noch dunkel ist. Trotzdem möchte ich nicht mehr jeden Tag mit dem Auto fahren.",
    questions: [
      {id:"r1q1",prompt:"Wie lange fährt die Person schon mit dem Fahrrad zur Arbeit?",options:["Seit drei Wochen","Seit drei Monaten","Seit einem Jahr"],answer:1,explanation:"Im ersten Satz steht: „Seit drei Monaten fahre ich …“"},
      {id:"r1q2",prompt:"Wie lange braucht die Person jetzt für den Arbeitsweg?",options:["Etwa 25 Minuten","Etwa 40 Minuten","Etwa 60 Minuten"],answer:0,explanation:"„Jetzt brauche ich nur noch fünfundzwanzig Minuten.“"},
      {id:"r1q3",prompt:"Warum fährt die Person durch den Park?",options:["Dort gibt es weniger Verkehr.","Der Weg ist kürzer als jede andere Strecke.","Dort kann sie Freunde treffen."],answer:0,explanation:"Sie hatte Angst vor dem Verkehr und nimmt deshalb den Radweg durch den Park."},
      {id:"r1q4",prompt:"Was macht die Person bei Regen?",options:["Sie bleibt zu Hause.","Sie nimmt den Bus.","Sie fährt mit dem Taxi."],answer:1,explanation:"Im Text steht ausdrücklich: „Bei Regen nehme ich weiterhin den Bus.“"},
      {id:"r1q5",prompt:"Was hat der Arbeitgeber gemacht?",options:["Er bezahlt ein neues Fahrrad.","Er hat eine Dusche gebaut.","Er hat einen sicheren Fahrradständer aufgestellt."],answer:2,explanation:"Der Arbeitgeber hat einen sicheren Fahrradständer im Innenhof aufgestellt."},
      {id:"r1q6",prompt:"Was ist für die Person im Winter schwierig?",options:["Sie muss früher aufstehen, wenn es noch dunkel ist.","Der Radweg ist immer geschlossen.","Sie kann ihr Fahrrad nicht im Hof parken."],answer:0,explanation:"Sie muss im Winter früh aufstehen, weil es morgens noch dunkel ist."}
    ]
  },
  {
    id: "r2", part: "Teil 2", title: "Stadtbibliothek: neue Öffnungszeiten",
    instructions: "Đọc thông báo và xác định thông tin đúng.",
    text: "Liebe Besucherinnen und Besucher, ab dem 1. März gelten in der Stadtbibliothek neue Öffnungszeiten. Von Montag bis Freitag öffnen wir bereits um 9 Uhr und schließen um 19 Uhr. Am Samstag sind wir wie bisher von 10 bis 14 Uhr für Sie da. Sonntags bleibt die Bibliothek geschlossen. Wegen der Renovierung ist der Lesesaal im zweiten Stock bis zum 15. März nicht zugänglich. Bücher können Sie während dieser Zeit im Erdgeschoss zurückgeben. Wer einen ruhigen Arbeitsplatz benötigt, kann kostenlos einen Platz im Gruppenraum reservieren. Bitte buchen Sie diesen Platz online mindestens einen Tag vorher.",
    questions: [
      {id:"r2q1",prompt:"Ab wann gelten die neuen Öffnungszeiten?",options:["Ab dem 1. Februar","Ab dem 1. März","Ab dem 15. März"],answer:1,explanation:"Thông báo ghi: „ab dem 1. März“."},
      {id:"r2q2",prompt:"Wann schließt die Bibliothek von Montag bis Freitag?",options:["Um 14 Uhr","Um 18 Uhr","Um 19 Uhr"],answer:2,explanation:"Ngày thường thư viện mở từ 9 đến 19 giờ."},
      {id:"r2q3",prompt:"Was ist am Samstag neu?",options:["Es gibt keine Änderung.","Die Bibliothek schließt später.","Die Bibliothek bleibt geschlossen."],answer:0,explanation:"„Am Samstag sind wir wie bisher von 10 bis 14 Uhr für Sie da.“"},
      {id:"r2q4",prompt:"Warum ist der Lesesaal vorübergehend geschlossen?",options:["Wegen eines Feiertags","Wegen einer Renovierung","Wegen einer Veranstaltung"],answer:1,explanation:"Lesesaal đóng vì renovation – sửa chữa/cải tạo."},
      {id:"r2q5",prompt:"Wo kann man Bücher zurückgeben?",options:["Im Erdgeschoss","Im zweiten Stock","Im Gruppenraum"],answer:0,explanation:"Có thể trả sách ở tầng trệt trong thời gian sửa chữa."},
      {id:"r2q6",prompt:"Wie kann man einen Platz im Gruppenraum bekommen?",options:["Man muss Mitglied werden.","Man muss telefonisch bezahlen.","Man soll mindestens einen Tag vorher online buchen."],answer:2,explanation:"Phải đặt chỗ online ít nhất trước một ngày."}
    ]
  },
  {
    id: "r3", part: "Teil 3", title: "E-Mail: Einladung zum Umzug",
    instructions: "Đọc email và trả lời câu hỏi về mục đích, thời gian, yêu cầu.",
    text: "Hallo Minh, endlich habe ich eine neue Wohnung gefunden! Sie ist zwar kleiner als meine alte, aber sie liegt direkt neben der U-Bahn. Am kommenden Samstag möchte ich umziehen. Könntest du mir vielleicht am Vormittag helfen? Wir treffen uns um halb neun vor meiner alten Wohnung. Für Getränke und ein gemeinsames Mittagessen sorge ich natürlich. Einen großen Transporter habe ich schon gemietet, aber wir müssen noch einige Kartons tragen und die Möbel einladen. Wenn du keine Zeit hast, ist das überhaupt kein Problem. Schreib mir bitte bis Donnerstag kurz Bescheid. Viele Grüße, Lukas",
    questions: [
      {id:"r3q1",prompt:"Warum freut sich Lukas über die neue Wohnung?",options:["Sie ist größer als die alte.","Sie liegt direkt neben der U-Bahn.","Sie hat einen großen Garten."],answer:1,explanation:"Căn hộ nằm ngay cạnh ga tàu điện ngầm."},
      {id:"r3q2",prompt:"Wann möchte Lukas umziehen?",options:["Am kommenden Samstag","Am kommenden Donnerstag","Am Sonntagmorgen"],answer:0,explanation:"Lukas dự định chuyển nhà vào thứ Bảy sắp tới."},
      {id:"r3q3",prompt:"Wann sollen die Freunde sich treffen?",options:["Um 8:30 Uhr","Um 9:30 Uhr","Um 12:30 Uhr"],answer:0,explanation:"„um halb neun“ là 8 giờ 30."},
      {id:"r3q4",prompt:"Was hat Lukas schon organisiert?",options:["Alle Umzugskartons","Ein Mittagessen im Restaurant","Einen großen Transporter"],answer:2,explanation:"Anh ấy đã thuê xe tải/xe van cỡ lớn."},
      {id:"r3q5",prompt:"Wobei braucht Lukas Hilfe?",options:["Beim Tragen der Kartons und Einladen der Möbel","Beim Streichen der neuen Wohnung","Beim Kauf eines Sofas"],answer:0,explanation:"Cần giúp khuân thùng và xếp đồ nội thất lên xe."},
      {id:"r3q6",prompt:"Bis wann soll Minh antworten?",options:["Bis Mittwoch","Bis Donnerstag","Bis Samstag"],answer:1,explanation:"Lukas yêu cầu trả lời trước thứ Năm."}
    ]
  },
  {
    id: "r4", part: "Teil 4", title: "Forum: Online einkaufen oder im Geschäft?",
    instructions: "Đọc các ý kiến ngắn và ghép quan điểm với người viết.",
    text: "Anna: Ich kaufe Kleidung lieber im Geschäft. Dort kann ich die Sachen anprobieren und sofort sehen, ob die Qualität stimmt. Online bestelle ich nur Dinge, die ich schon kenne.\n\nBen: Für mich ist Online-Shopping sehr praktisch. Ich arbeite lange und habe oft keine Zeit, in die Stadt zu fahren. Wenn etwas nicht passt, schicke ich es einfach zurück.\n\nClara: Ich versuche, möglichst wenig online zu bestellen. Die vielen Pakete und Rücksendungen belasten die Umwelt. Außerdem möchte ich die kleinen Geschäfte in meinem Viertel unterstützen.\n\nDavid: Ich vergleiche vor dem Kauf immer die Preise im Internet. Manchmal kaufe ich danach im Laden, manchmal bestelle ich online. Wichtig ist mir, nicht zu viel Geld auszugeben.",
    questions: [
      {id:"r4q1",prompt:"Wer möchte Kleidung vor dem Kauf anprobieren?",options:["Anna","Ben","David"],answer:0,explanation:"Anna thích thử quần áo tại cửa hàng để kiểm tra chất lượng."},
      {id:"r4q2",prompt:"Wer hat wegen der Arbeit wenig Zeit zum Einkaufen?",options:["Clara","Ben","Anna"],answer:1,explanation:"Ben làm việc nhiều giờ nên thích sự tiện lợi của mua sắm online."},
      {id:"r4q3",prompt:"Wer denkt besonders an die Umwelt?",options:["David","Anna","Clara"],answer:2,explanation:"Clara nhắc đến tác động môi trường của bưu kiện và hàng trả lại."},
      {id:"r4q4",prompt:"Wer unterstützt lieber lokale Geschäfte?",options:["Clara","Ben","David"],answer:0,explanation:"Clara muốn ủng hộ các cửa hàng nhỏ trong khu phố."},
      {id:"r4q5",prompt:"Wer vergleicht vor dem Kauf die Preise?",options:["Ben","David","Anna"],answer:1,explanation:"David luôn so sánh giá trên Internet trước khi mua."},
      {id:"r4q6",prompt:"Wer bestellt online nur bekannte Produkte?",options:["Anna","Clara","Ben"],answer:0,explanation:"Anna chỉ đặt online những món hàng mà cô ấy đã biết."}
    ]
  },
  {
    id: "r5", part: "Teil 5", title: "Hinweise im Bürgeramt",
    instructions: "Đọc quy định và chọn cách xử lý phù hợp.",
    text: "Informationen für Ihren Termin im Bürgeramt: Bitte erscheinen Sie pünktlich und bringen Sie Ihren gültigen Reisepass oder Personalausweis mit. Für die Anmeldung einer neuen Wohnung benötigen Sie außerdem eine Wohnungsgeberbestätigung. Wenn Sie einen Termin nicht wahrnehmen können, sagen Sie ihn bitte spätestens 24 Stunden vorher online ab. Ohne Termin können Sie nur donnerstags zwischen 8 und 10 Uhr kommen; rechnen Sie dann jedoch mit längeren Wartezeiten. Zahlungen sind bar oder mit EC-Karte möglich. Kreditkarten werden nicht akzeptiert.",
    questions: [
      {id:"r5q1",prompt:"Was muss man zum Termin unbedingt mitbringen?",options:["Ein Foto und einen Führerschein","Einen gültigen Ausweis oder Reisepass","Nur die Bankkarte"],answer:1,explanation:"Cần giấy tờ tùy thân hợp lệ hoặc hộ chiếu."},
      {id:"r5q2",prompt:"Was braucht man für die Anmeldung einer neuen Wohnung zusätzlich?",options:["Eine Wohnungsgeberbestätigung","Einen Arbeitsvertrag","Eine Krankenversicherungskarte"],answer:0,explanation:"Đăng ký nơi ở mới cần giấy xác nhận của chủ nhà."},
      {id:"r5q3",prompt:"Wann muss man einen Termin spätestens absagen?",options:["Eine Stunde vorher","24 Stunden vorher","Eine Woche vorher"],answer:1,explanation:"Phải hủy online trước ít nhất 24 giờ."},
      {id:"r5q4",prompt:"Wann kann man ohne Termin kommen?",options:["Jeden Montagmorgen","Donnerstags von 8 bis 10 Uhr","Freitags nach 16 Uhr"],answer:1,explanation:"Khung không cần hẹn là thứ Năm từ 8 đến 10 giờ."},
      {id:"r5q5",prompt:"Was sollte man bei einem Besuch ohne Termin erwarten?",options:["Längere Wartezeiten","Eine zusätzliche Gebühr","Eine kürzere Beratung"],answer:0,explanation:"Có thể phải chờ lâu hơn."},
      {id:"r5q6",prompt:"Wie kann man bezahlen?",options:["Nur mit Kreditkarte","Bar oder mit EC-Karte","Nur per Überweisung"],answer:1,explanation:"Chấp nhận tiền mặt hoặc EC-Karte; không nhận thẻ tín dụng."}
    ]
  }
];

export const listeningGroups: ListeningGroup[] = [
  {
    id:"h1",part:"Teil 1",title:"Kurze Ansagen",instructions:"Nghe thông báo ngắn. Mỗi đoạn được đọc một lần trong bài thi mô phỏng; ở chế độ luyện tập bạn có thể nghe lại.",
    script:"Guten Morgen. Eine wichtige Information für alle Fahrgäste: Der Zug nach Köln fährt heute nicht von Gleis vier, sondern von Gleis sieben. Die Abfahrt ist um 9 Uhr 20. Bitte achten Sie auf die Anzeigen am Bahnhof.",
    questions:[
      {id:"h1q1",prompt:"Wohin fährt der Zug?",options:["Nach Köln","Nach Berlin","Nach Hamburg"],answer:0,explanation:"Thông báo nói chuyến tàu đi Köln."},
      {id:"h1q2",prompt:"Von welchem Gleis fährt der Zug heute?",options:["Gleis vier","Gleis sieben","Gleis neun"],answer:1,explanation:"Tàu đổi từ sân ga 4 sang sân ga 7."},
      {id:"h1q3",prompt:"Wann fährt der Zug ab?",options:["Um 9:02 Uhr","Um 9:20 Uhr","Um 9:40 Uhr"],answer:1,explanation:"Giờ khởi hành là 9:20."},
      {id:"h1q4",prompt:"Was sollen die Fahrgäste beachten?",options:["Die Anzeigen am Bahnhof","Die Preise im Internet","Die Sitzplatznummern"],answer:0,explanation:"Hành khách cần chú ý bảng thông tin tại ga."},
      {id:"h1q5",prompt:"Was ist heute anders?",options:["Der Zielort","Das Gleis","Die Fahrkarte"],answer:1,explanation:"Chỉ sân ga thay đổi."},
      {id:"h1q6",prompt:"Wer bekommt die Information?",options:["Alle Fahrgäste","Nur Mitarbeiter","Nur Reisende nach Berlin"],answer:0,explanation:"Thông báo dành cho tất cả hành khách."},
      {id:"h1q7",prompt:"Ist die Abfahrt später als geplant?",options:["Ja, um 20 Minuten","Nein, die Ansage nennt nur ein anderes Gleis.","Ja, der Zug fällt aus."],answer:1,explanation:"Không nói tàu trễ; chỉ thay đổi sân ga."}
    ]
  },
  {
    id:"h2",part:"Teil 2",title:"Radiointerview: Gesund im Alltag",instructions:"Nghe cuộc phỏng vấn và xác định chi tiết.",
    script:"Moderator: Frau Berger, Sie arbeiten als Ernährungsberaterin. Was ist Ihrer Meinung nach im Alltag besonders wichtig?\nBerger: Viele Menschen glauben, man muss jeden Tag lange Sport machen und eine strenge Diät halten. Das stimmt nicht. Viel wichtiger ist, regelmäßig zu essen, genug Wasser zu trinken und sich täglich ein bisschen zu bewegen. Schon ein Spaziergang von zwanzig Minuten kann helfen.\nModerator: Und was empfehlen Sie Menschen, die wenig Zeit haben?\nBerger: Bereiten Sie am Wochenende einfache Mahlzeiten vor. Dann müssen Sie nach der Arbeit nicht jeden Abend lange kochen. Und bitte vergessen Sie nicht das Frühstück. Es muss nicht groß sein, aber ein Joghurt oder ein Stück Obst ist besser als gar nichts.",
    questions:[
      {id:"h2q1",prompt:"In welchem Bereich arbeitet Frau Berger?",options:["Als Ärztin","Als Ernährungsberaterin","Als Sportlehrerin"],answer:1,explanation:"Người dẫn chương trình giới thiệu bà là chuyên gia tư vấn dinh dưỡng."},
      {id:"h2q2",prompt:"Was ist laut Frau Berger besonders wichtig?",options:["Eine strenge Diät","Jeden Tag zwei Stunden Sport","Regelmäßiges Essen, Wasser und Bewegung"],answer:2,explanation:"Bà nhấn mạnh ăn đều, uống đủ nước và vận động mỗi ngày."},
      {id:"h2q3",prompt:"Wie lange kann ein Spaziergang schon helfen?",options:["Zwanzig Minuten","Eine Stunde","Zehn Minuten"],answer:0,explanation:"Một cuộc đi bộ 20 phút cũng có ích."},
      {id:"h2q4",prompt:"Wann soll man Mahlzeiten vorbereiten?",options:["Jeden Morgen","Am Wochenende","Nach Mitternacht"],answer:1,explanation:"Bà khuyên chuẩn bị món ăn vào cuối tuần."},
      {id:"h2q5",prompt:"Warum ist das sinnvoll?",options:["Man spart Zeit nach der Arbeit.","Man muss nie mehr einkaufen.","Man kann länger schlafen."],answer:0,explanation:"Chuẩn bị trước giúp tiết kiệm thời gian sau giờ làm."},
      {id:"h2q6",prompt:"Was sagt sie über das Frühstück?",options:["Es muss sehr groß sein.","Man sollte es nicht vergessen.","Kaffee allein reicht immer."],answer:1,explanation:"Bà khuyên không nên bỏ bữa sáng."},
      {id:"h2q7",prompt:"Welches Frühstück nennt sie als Beispiel?",options:["Joghurt oder Obst","Pizza und Pommes","Fleisch und Reis"],answer:0,explanation:"Ví dụ là sữa chua hoặc một miếng trái cây."},
      {id:"h2q8",prompt:"Was hält Frau Berger für weniger wichtig?",options:["Eine strenge Diät und sehr viel Sport","Genug Wasser","Regelmäßige Mahlzeiten"],answer:0,explanation:"Bà phủ nhận việc cần ăn kiêng nghiêm ngặt và tập luyện quá lâu."}
    ]
  },
  {
    id:"h3",part:"Teil 3",title:"Gespräch: Ein Wochenende planen",instructions:"Nghe hội thoại hai người và chọn thông tin đúng.",
    script:"Lea: Hast du am Wochenende Zeit? Ich möchte mit dem Fahrrad zum See fahren.\nTom: Am Samstag kann ich leider erst nachmittags. Vormittags muss ich meiner Schwester beim Umzug helfen.\nLea: Kein Problem. Wir könnten uns um halb drei am Bahnhof treffen.\nTom: Gute Idee. Sollen wir etwas zu essen mitbringen?\nLea: Ja, ich mache ein paar Sandwiches. Kannst du Wasser und Obst kaufen?\nTom: Natürlich. Und wenn es regnet?\nLea: Dann gehen wir ins Stadtmuseum. Das hat bis 18 Uhr geöffnet.",
    questions:[
      {id:"h3q1",prompt:"Was möchten Lea und Tom am Wochenende machen?",options:["Rad fahren und zum See gehen","Ins Kino gehen","Eine Stadtführung machen"],answer:0,explanation:"Lea đề xuất đạp xe tới hồ."},
      {id:"h3q2",prompt:"Warum kann Tom am Samstagvormittag nicht?",options:["Er muss arbeiten.","Er hilft seiner Schwester beim Umzug.","Er hat einen Arzttermin."],answer:1,explanation:"Tom giúp em/chị gái chuyển nhà."},
      {id:"h3q3",prompt:"Wann wollen sie sich treffen?",options:["Um 14:30 Uhr","Um 13:30 Uhr","Um 15:30 Uhr"],answer:0,explanation:"„halb drei“ nghĩa là 14:30."},
      {id:"h3q4",prompt:"Wo treffen sie sich?",options:["Am See","Am Bahnhof","Vor dem Museum"],answer:1,explanation:"Họ hẹn gặp ở nhà ga."},
      {id:"h3q5",prompt:"Was bringt Lea mit?",options:["Wasser und Obst","Sandwiches","Kuchen"],answer:1,explanation:"Lea sẽ chuẩn bị sandwiches."},
      {id:"h3q6",prompt:"Was soll Tom kaufen?",options:["Wasser und Obst","Brot und Käse","Ein Museumsticket"],answer:0,explanation:"Tom mua nước và trái cây."},
      {id:"h3q7",prompt:"Was machen sie bei Regen?",options:["Sie bleiben zu Hause.","Sie gehen ins Stadtmuseum.","Sie fahren mit dem Zug weg."],answer:1,explanation:"Nếu mưa họ sẽ đến bảo tàng thành phố."}
    ]
  },
  {
    id:"h4",part:"Teil 4",title:"Vortrag: Arbeiten im Homeoffice",
    instructions:"Nghe bài nói và chọn ý chính cũng như các chi tiết.",
    script:"In den letzten Jahren arbeiten immer mehr Menschen von zu Hause. Das hat Vorteile: Man spart den Weg ins Büro und kann den Tag oft flexibler planen. Viele Beschäftigte sagen auch, dass sie sich zu Hause besser konzentrieren können. Es gibt aber Probleme. Wer den ganzen Tag allein arbeitet, vermisst manchmal den Kontakt zu Kollegen. Außerdem fällt es nicht immer leicht, Arbeit und Freizeit zu trennen. Experten empfehlen deshalb feste Arbeitszeiten und regelmäßige Pausen. Unternehmen sollten außerdem gemeinsame Treffen im Büro organisieren, damit der persönliche Austausch nicht verloren geht.",
    questions:[
      {id:"h4q1",prompt:"Worum geht es in dem Vortrag?",options:["Um Homeoffice","Um Urlaubsplanung","Um neue Computer"],answer:0,explanation:"Bài nói đề cập làm việc tại nhà."},
      {id:"h4q2",prompt:"Welchen Weg spart man im Homeoffice?",options:["Den Weg zur Universität","Den Weg ins Büro","Den Weg zum Supermarkt"],answer:1,explanation:"Làm ở nhà giúp tiết kiệm quãng đường đến văn phòng."},
      {id:"h4q3",prompt:"Was fällt manchen Beschäftigten leichter?",options:["Die Konzentration","Das Kochen","Das Einkaufen"],answer:0,explanation:"Một số người tập trung tốt hơn ở nhà."},
      {id:"h4q4",prompt:"Welches Problem wird genannt?",options:["Zu viele Dienstreisen","Wenig Kontakt zu Kollegen","Zu kurze Ferien"],answer:1,explanation:"Làm việc một mình có thể thiếu tiếp xúc với đồng nghiệp."},
      {id:"h4q5",prompt:"Was ist manchmal schwierig?",options:["Arbeit und Freizeit zu trennen","Den Computer einzuschalten","Mit dem Bus zu fahren"],answer:0,explanation:"Khó tách biệt công việc và thời gian riêng."},
      {id:"h4q6",prompt:"Was empfehlen Experten?",options:["Länger ohne Pause arbeiten","Feste Arbeitszeiten und regelmäßige Pausen","Jeden Tag den Arbeitsplatz wechseln"],answer:1,explanation:"Chuyên gia khuyên giờ làm cố định và nghỉ đều đặn."},
      {id:"h4q7",prompt:"Was sollten Unternehmen organisieren?",options:["Gemeinsame Treffen im Büro","Mehr Online-Werbung","Kürzere Mittagessen"],answer:0,explanation:"Công ty nên tổ chức các buổi gặp trực tiếp tại văn phòng."},
      {id:"h4q8",prompt:"Was soll dadurch erhalten bleiben?",options:["Der persönliche Austausch","Die tägliche Fahrtzeit","Die Zahl der E-Mails"],answer:0,explanation:"Mục đích là giữ sự trao đổi trực tiếp giữa mọi người."}
    ]
  }
];

export const writingTasks = [
  {
    id:"w1",part:"Teil 1",title:"Persönliche E-Mail",time:20,minWords:80,maxWords:120,
    prompt:"Ein Freund / Eine Freundin hat dich zu einer Geburtstagsfeier eingeladen. Du kannst leider nicht kommen. Schreibe eine E-Mail.",
    points:["Bedanke dich für die Einladung.","Erkläre, warum du nicht kommen kannst.","Schlage einen anderen Termin für ein Treffen vor."],
    sample:"Liebe Sara, vielen Dank für deine Einladung. Leider kann ich am Samstag nicht zu deiner Feier kommen, weil ich an diesem Tag einen wichtigen Termin mit meiner Familie habe. Das finde ich sehr schade. Vielleicht können wir uns nächste Woche treffen. Am Mittwoch oder Donnerstag habe ich ab 18 Uhr Zeit. Wir könnten zusammen essen gehen. Ich wünsche dir eine tolle Feier und hoffe, dass wir uns bald sehen. Liebe Grüße, Mai",
    rubric:["Đáp ứng đủ 3 ý bắt buộc","Bố cục email rõ ràng, lời chào/kết thư phù hợp","Liên kết câu và trật tự từ","Từ vựng và ngữ pháp phù hợp B1"]
  },
  {
    id:"w2",part:"Teil 2",title:"Forumsbeitrag",time:25,minWords:80,maxWords:120,
    prompt:"Thema: Sollten Jugendliche einen Nebenjob haben? Schreiben Sie Ihre Meinung in einem Online-Forum.",
    points:["Schreiben Sie Ihre Meinung.","Nennen Sie Gründe für Ihre Meinung.","Beschreiben Sie eine Alternative oder ein Beispiel.","Schließen Sie Ihren Beitrag ab."],
    sample:"Ich finde, dass Jugendliche einen kleinen Nebenjob haben können, wenn die Schule nicht darunter leidet. Einerseits lernen sie, Verantwortung zu übernehmen und mit Geld umzugehen. Andererseits brauchen sie genug Zeit für Hausaufgaben und Erholung. Meiner Meinung nach sind wenige Stunden am Wochenende sinnvoll. Wer keinen Job findet, kann auch zu Hause Aufgaben übernehmen und dafür Taschengeld bekommen. Wichtig ist, dass die Schule immer an erster Stelle steht.",
    rubric:["Nêu quan điểm rõ ràng","Có lý do và ví dụ minh họa","Cấu trúc bài đăng diễn đàn hợp lý","Ngữ pháp, từ vựng và mạch lạc"]
  },
  {
    id:"w3",part:"Teil 3",title:"Formelle Nachricht",time:15,minWords:40,maxWords:60,
    prompt:"Sie haben einen Termin mit Ihrer Deutschlehrerin. Sie können nicht kommen. Schreiben Sie eine kurze Nachricht.",
    points:["Entschuldigen Sie sich.","Erklären Sie kurz den Grund.","Bitten Sie um einen neuen Termin."],
    sample:"Sehr geehrte Frau Müller, leider kann ich morgen nicht zu unserem Termin kommen, da ich krank bin. Dafür möchte ich mich entschuldigen. Wäre es möglich, einen neuen Termin für nächste Woche zu vereinbaren? Vielen Dank für Ihr Verständnis. Mit freundlichen Grüßen, Mai Nguyen",
    rubric:["Đủ thông tin chính","Văn phong trang trọng","Yêu cầu lịch hẹn mới rõ ràng","Ngữ pháp và chính tả"]
  }
];

export const speakingTasks = [
  {
    id:"s1",part:"Teil 1",title:"Gemeinsam etwas planen",
    prompt:"Ein Freund aus Deutschland besucht Ihre Stadt. Sie möchten gemeinsam einen Tagesausflug organisieren.",
    cues:["Wann und wo treffen?","Wie reisen?","Was besichtigen?","Wo essen?","Wer organisiert welche Dinge?"],
    useful:["Wie wäre es, wenn wir …?","Ich würde vorschlagen, dass …","Das klingt gut. Allerdings …","Wir könnten auch …","Einverstanden. Dann machen wir das so."]
  },
  {
    id:"s2",part:"Teil 2",title:"Ein Thema präsentieren",
    prompt:"Thema: „Sollten Kinder früh eine Fremdsprache lernen?“ Präsentieren Sie Ihre Meinung.",
    cues:["Stellen Sie das Thema vor.","Berichten Sie über Ihre Erfahrungen.","Nennen Sie Vor- und Nachteile.","Sagen Sie Ihre Meinung und begründen Sie sie."],
    useful:["Heute möchte ich über das Thema … sprechen.","Meiner Erfahrung nach …","Ein Vorteil ist, dass …","Auf der anderen Seite …","Zusammenfassend bin ich der Meinung, dass …"]
  },
  {
    id:"s3",part:"Teil 3",title:"Auf Fragen reagieren",
    prompt:"Hören Sie der Präsentation Ihres Partners zu. Geben Sie Feedback und stellen Sie eine Frage. Antworten Sie anschließend auf Fragen zu Ihrer eigenen Präsentation.",
    cues:["Was war interessant?","Womit stimmen Sie überein?","Welche Frage möchten Sie stellen?","Wie können Sie Ihre Meinung begründen?"],
    useful:["Deine Präsentation war interessant, besonders …","Ich stimme dir zu, weil …","Ich habe noch eine Frage: …","Das ist ein guter Punkt. Ich denke außerdem, dass …"]
  }
];

export const vocabulary = [
  ["die Bewerbung","hồ sơ ứng tuyển","Ich schreibe eine Bewerbung für die Stelle."],
  ["die Erfahrung","kinh nghiệm","Ich habe Erfahrung im Kundenservice."],
  ["vereinbaren","thỏa thuận, sắp xếp","Wir müssen einen neuen Termin vereinbaren."],
  ["die Möglichkeit","khả năng, cơ hội","Gibt es eine andere Möglichkeit?"],
  ["sich entscheiden","quyết định","Ich muss mich bis Freitag entscheiden."],
  ["die Voraussetzung","điều kiện tiên quyết","Gute Deutschkenntnisse sind eine wichtige Voraussetzung."],
  ["die Umgebung","môi trường, khu vực xung quanh","In dieser Umgebung gibt es viele Parks."],
  ["die Veranstaltung","sự kiện","Die Veranstaltung beginnt um 18 Uhr."],
  ["die Ernährung","dinh dưỡng","Eine gesunde Ernährung ist wichtig."],
  ["die Verantwortung","trách nhiệm","Eltern tragen viel Verantwortung."],
  ["zuverlässig","đáng tin cậy","Meine Kollegin ist sehr zuverlässig."],
  ["die Herausforderung","thử thách","Die neue Arbeit ist eine große Herausforderung."],
  ["vermeiden","tránh","Man sollte unnötigen Stress vermeiden."],
  ["sich bewerben um","ứng tuyển vào","Er bewirbt sich um eine Ausbildungsstelle."],
  ["teilnehmen an","tham gia vào","Ich nehme an einem Deutschkurs teil."],
  ["sich kümmern um","chăm sóc, giải quyết","Sie kümmert sich um ihre Großmutter."],
  ["abhängig von","phụ thuộc vào","Der Preis ist von der Qualität abhängig."],
  ["die Meinung","ý kiến","Meiner Meinung nach ist das sinnvoll."],
  ["der Vorteil","ưu điểm","Ein Vorteil ist die flexible Arbeitszeit."],
  ["der Nachteil","nhược điểm","Ein Nachteil sind die hohen Kosten."],
  ["die Voraussetzung","điều kiện","Welche Voraussetzungen muss man erfüllen?"],
  ["die Bewerbung","đơn ứng tuyển","Die Bewerbung muss vollständig sein."],
  ["die Rechnung","hóa đơn","Könnten Sie mir bitte die Rechnung bringen?"],
  ["die Versicherung","bảo hiểm","Eine Krankenversicherung ist notwendig."],
  ["die Umgebung","khu vực xung quanh","Wir wohnen in einer ruhigen Umgebung."],
  ["die Verspätung","sự chậm trễ","Der Zug hat heute zehn Minuten Verspätung."],
  ["die Rückmeldung","phản hồi","Vielen Dank für Ihre schnelle Rückmeldung."],
  ["die Vereinbarung","thỏa thuận","Wir haben eine Vereinbarung getroffen."],
  ["die Entscheidung","quyết định","Das war eine schwierige Entscheidung."],
  ["die Möglichkeit","khả năng","Ich habe keine Möglichkeit, früher zu kommen."],
  ["die Gesundheit","sức khỏe","Gesundheit ist wichtiger als Geld."],
  ["die Bewegung","sự vận động","Regelmäßige Bewegung tut gut."],
  ["die Weiterbildung","đào tạo nâng cao","Mein Arbeitgeber bezahlt die Weiterbildung."],
  ["die Arbeitszeit","thời gian làm việc","Meine Arbeitszeit endet um 17 Uhr."],
  ["die Freizeit","thời gian rảnh","In meiner Freizeit lese ich gern."],
  ["die Unterkunft","chỗ ở","Wir suchen eine günstige Unterkunft."],
  ["die Umgebung","môi trường xung quanh","Die Umgebung ist sehr familienfreundlich."],
  ["die Beziehung","mối quan hệ","Eine gute Beziehung braucht Vertrauen."],
  ["die Nachricht","tin nhắn, thông báo","Ich habe deine Nachricht erst spät gelesen."],
  ["die Voraussetzung","điều kiện cần","Das ist eine wichtige Voraussetzung für den Kurs."],
  ["die Unterstützung","sự hỗ trợ","Vielen Dank für Ihre Unterstützung."],
  ["die Teilnahme","sự tham gia","Die Teilnahme am Kurs ist kostenlos."],
  ["die Gelegenheit","dịp, cơ hội","Das ist eine gute Gelegenheit, Deutsch zu üben."],
  ["die Entwicklung","sự phát triển","Die technische Entwicklung geht schnell."],
  ["die Umwelt","môi trường","Wir sollten die Umwelt schützen."],
  ["die Erlaubnis","sự cho phép","Dafür brauche ich die Erlaubnis meiner Eltern."],
  ["die Gewohnheit","thói quen","Früh aufzustehen ist eine gute Gewohnheit."],
  ["die Geduld","sự kiên nhẫn","Beim Sprachenlernen braucht man Geduld."],
  ["die Fähigkeit","khả năng, kỹ năng","Teamarbeit ist eine wichtige Fähigkeit."],
  ["die Absicht","ý định","Ich habe nicht die Absicht, umzuziehen."],
  ["die Änderung","sự thay đổi","Es gibt eine kleine Änderung im Programm."]
] as const;
