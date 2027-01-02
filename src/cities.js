// City search: English name|Russian name|latitude|longitude.
// The point is a good centre for the overlay (between Manhattan and Brooklyn for New York), not the town hall.
const LIST = `London|Лондон|51.507|-0.128
Birmingham|Бирмингем|52.480|-1.903
Manchester|Манчестер|53.479|-2.245
Liverpool|Ливерпуль|53.407|-2.970
Leeds|Лидс|53.797|-1.544
Sheffield|Шеффилд|53.381|-1.470
Bristol|Бристоль|51.454|-2.597
Newcastle upon Tyne|Ньюкасл|54.974|-1.613
Nottingham|Ноттингем|52.953|-1.150
Leicester|Лестер|52.636|-1.133
Southampton|Саутгемптон|50.912|-1.404
Portsmouth|Портсмут|50.815|-1.091
Brighton|Брайтон|50.835|-0.139
Plymouth|Плимут|50.385|-4.142
Norwich|Норидж|52.628|1.297
Cambridge|Кембридж|52.205|0.121
Oxford|Оксфорд|51.752|-1.258
Reading|Рединг|51.456|-0.971
Milton Keynes|Милтон-Кинс|52.041|-0.756
Coventry|Ковентри|52.408|-1.510
Derby|Дерби|52.922|-1.476
Hull|Халл|53.750|-0.333
York|Йорк|53.960|-1.087
Glasgow|Глазго|55.861|-4.250
Edinburgh|Эдинбург|55.945|-3.189
Aberdeen|Абердин|57.148|-2.115
Cardiff|Кардифф|51.490|-3.179
Swansea|Суонси|51.630|-3.943
Belfast|Белфаст|54.597|-5.930
Dublin|Дублин|53.350|-6.260
Cork|Корк|51.898|-8.471
New York|Нью-Йорк|40.730|-73.960
Los Angeles|Лос-Анджелес|34.052|-118.244
Chicago|Чикаго|41.878|-87.680
Houston|Хьюстон|29.760|-95.370
Phoenix|Финикс|33.448|-112.074
Philadelphia|Филадельфия|39.953|-75.164
San Antonio|Сан-Антонио|29.425|-98.494
San Diego|Сан-Диего|32.750|-117.130
Dallas|Даллас|32.777|-96.797
Austin|Остин|30.267|-97.743
San Jose|Сан-Хосе|37.338|-121.886
Jacksonville|Джексонвилл|30.332|-81.656
Fort Worth|Форт-Уэрт|32.755|-97.331
Columbus|Колумбус|39.961|-82.999
Charlotte|Шарлотт|35.227|-80.843
Indianapolis|Индианаполис|39.768|-86.158
San Francisco|Сан-Франциско|37.765|-122.430
Seattle|Сиэтл|47.606|-122.332
Denver|Денвер|39.739|-104.990
Washington|Вашингтон|38.907|-77.037
Nashville|Нэшвилл|36.163|-86.781
Oklahoma City|Оклахома-Сити|35.468|-97.516
Boston|Бостон|42.350|-71.080
El Paso|Эль-Пасо|31.759|-106.487
Portland|Портленд|45.515|-122.678
Las Vegas|Лас-Вегас|36.150|-115.150
Detroit|Детройт|42.350|-83.070
Memphis|Мемфис|35.150|-90.020
Louisville|Луисвилл|38.243|-85.759
Baltimore|Балтимор|39.290|-76.612
Milwaukee|Милуоки|43.039|-87.940
Albuquerque|Альбукерке|35.084|-106.650
Tucson|Тусон|32.222|-110.975
Fresno|Фресно|36.738|-119.787
Sacramento|Сакраменто|38.582|-121.494
Kansas City|Канзас-Сити|39.100|-94.578
Atlanta|Атланта|33.749|-84.388
Omaha|Омаха|41.257|-95.960
Miami|Майами|25.780|-80.220
Orlando|Орландо|28.538|-81.379
Tampa|Тампа|27.965|-82.457
Minneapolis|Миннеаполис|44.978|-93.265
New Orleans|Новый Орлеан|29.961|-90.072
Cleveland|Кливленд|41.485|-81.680
Pittsburgh|Питтсбург|40.441|-79.996
Cincinnati|Цинциннати|39.113|-84.512
St. Louis|Сент-Луис|38.627|-90.220
Salt Lake City|Солт-Лейк-Сити|40.751|-111.891
Honolulu|Гонолулу|21.317|-157.850
Anchorage|Анкоридж|61.198|-149.880
Raleigh|Роли|35.780|-78.639
Richmond|Ричмонд|37.541|-77.436
Buffalo|Буффало|42.896|-78.860
Boise|Бойсе|43.615|-116.202
Toronto|Торонто|43.680|-79.390
Montreal|Монреаль|45.515|-73.590
Vancouver|Ванкувер|49.260|-123.110
Calgary|Калгари|51.045|-114.071
Edmonton|Эдмонтон|53.546|-113.494
Ottawa|Оттава|45.411|-75.697
Winnipeg|Виннипег|49.895|-97.138
Quebec City|Квебек|46.813|-71.230
Halifax|Галифакс|44.649|-63.590
Hamilton|Гамильтон|43.246|-79.871
Mexico City|Мехико|19.433|-99.133
Guadalajara|Гвадалахара|20.659|-103.350
Monterrey|Монтеррей|25.686|-100.316
Tijuana|Тихуана|32.505|-117.020
Puebla|Пуэбла|19.041|-98.206
Cancún|Канкун|21.161|-86.852
São Paulo|Сан-Паулу|-23.551|-46.633
Rio de Janeiro|Рио-де-Жанейро|-22.915|-43.210
Brasília|Бразилиа|-15.794|-47.882
Salvador|Салвадор|-12.965|-38.480
Fortaleza|Форталеза|-3.752|-38.527
Belo Horizonte|Белу-Оризонти|-19.917|-43.934
Curitiba|Куритиба|-25.429|-49.267
Recife|Ресифи|-8.054|-34.910
Porto Alegre|Порту-Алегри|-30.035|-51.200
Manaus|Манаус|-3.089|-60.012
Buenos Aires|Буэнос-Айрес|-34.614|-58.422
Córdoba|Кордова|-31.420|-64.189
Rosario|Росарио|-32.947|-60.660
Santiago|Сантьяго|-33.449|-70.660
Bogotá|Богота|4.650|-74.090
Medellín|Медельин|6.244|-75.581
Cali|Кали|3.442|-76.522
Lima|Лима|-12.076|-77.043
Quito|Кито|-0.191|-78.488
Guayaquil|Гуаякиль|-2.170|-79.908
Caracas|Каракас|10.481|-66.904
Montevideo|Монтевидео|-34.881|-56.165
Asunción|Асунсьон|-25.284|-57.596
La Paz|Ла-Пас|-16.500|-68.129
Santa Cruz de la Sierra|Санта-Крус|-17.784|-63.182
Havana|Гавана|23.114|-82.377
Santo Domingo|Санто-Доминго|18.486|-69.921
San Juan|Сан-Хуан|18.426|-66.076
Guatemala City|Гватемала|14.624|-90.517
San Salvador|Сан-Сальвадор|13.692|-89.218
Tegucigalpa|Тегусигальпа|14.082|-87.202
Managua|Манагуа|12.125|-86.256
San José|Сан-Хосе (Коста-Рика)|9.928|-84.091
Panama City|Панама|9.003|-79.519
Kingston|Кингстон|18.001|-76.793
Paris|Париж|48.857|2.345
Marseille|Марсель|43.297|5.390
Lyon|Лион|45.764|4.846
Toulouse|Тулуза|43.605|1.444
Nice|Ницца|43.710|7.252
Nantes|Нант|47.218|-1.554
Bordeaux|Бордо|44.838|-0.579
Lille|Лилль|50.629|3.057
Strasbourg|Страсбург|48.573|7.752
Berlin|Берлин|52.515|13.395
Hamburg|Гамбург|53.561|9.994
Munich|Мюнхен|48.137|11.575
Cologne|Кёльн|50.938|6.950
Frankfurt|Франкфурт|50.111|8.682
Stuttgart|Штутгарт|48.776|9.183
Düsseldorf|Дюссельдорф|51.228|6.783
Dortmund|Дортмунд|51.514|7.465
Essen|Эссен|51.456|7.012
Leipzig|Лейпциг|51.340|12.374
Dresden|Дрезден|51.050|13.737
Hanover|Ганновер|52.376|9.732
Nuremberg|Нюрнберг|49.452|11.077
Bremen|Бремен|53.079|8.802
Vienna|Вена|48.208|16.374
Graz|Грац|47.071|15.440
Salzburg|Зальцбург|47.810|13.055
Zurich|Цюрих|47.377|8.532
Geneva|Женева|46.204|6.143
Basel|Базель|47.560|7.589
Bern|Берн|46.948|7.447
Amsterdam|Амстердам|52.367|4.895
Rotterdam|Роттердам|51.924|4.478
The Hague|Гаага|52.069|4.313
Utrecht|Утрехт|52.091|5.122
Eindhoven|Эйндховен|51.441|5.470
Brussels|Брюссель|50.850|4.352
Antwerp|Антверпен|51.220|4.412
Luxembourg|Люксембург|49.611|6.130
Madrid|Мадрид|40.427|-3.694
Barcelona|Барселона|41.397|2.150
Valencia|Валенсия|39.470|-0.376
Seville|Севилья|37.389|-5.974
Zaragoza|Сарагоса|41.649|-0.889
Málaga|Малага|36.721|-4.441
Bilbao|Бильбао|43.263|-2.935
Palma|Пальма|39.580|2.650
Las Palmas|Лас-Пальмас|28.114|-15.440
Lisbon|Лиссабон|38.732|-9.149
Porto|Порту|41.158|-8.619
Rome|Рим|41.898|12.486
Milan|Милан|45.464|9.190
Naples|Неаполь|40.862|14.258
Turin|Турин|45.070|7.677
Palermo|Палермо|38.116|13.351
Florence|Флоренция|43.775|11.246
Venice|Венеция|45.440|12.316
Bologna|Болонья|44.494|11.343
Athens|Афины|37.984|23.728
Thessaloniki|Салоники|40.640|22.954
Copenhagen|Копенгаген|55.681|12.558
Stockholm|Стокгольм|59.329|18.059
Gothenburg|Гётеборг|57.709|11.975
Malmö|Мальмё|55.595|13.014
Oslo|Осло|59.924|10.752
Bergen|Берген|60.381|5.332
Helsinki|Хельсинки|60.190|24.938
Tampere|Тампере|61.498|23.761
Reykjavik|Рейкьявик|64.137|-21.892
Valletta|Валлетта|35.899|14.494
Warsaw|Варшава|52.230|21.012
Kraków|Краков|50.062|19.948
Łódź|Лодзь|51.764|19.456
Wrocław|Вроцлав|51.108|17.039
Poznań|Познань|52.406|16.925
Gdańsk|Гданьск|54.362|18.617
Prague|Прага|50.083|14.431
Brno|Брно|49.195|16.607
Bratislava|Братислава|48.149|17.117
Budapest|Будапешт|47.498|19.050
Bucharest|Бухарест|44.437|26.103
Cluj-Napoca|Клуж-Напока|46.770|23.591
Sofia|София|42.693|23.322
Plovdiv|Пловдив|42.142|24.749
Varna|Варна|43.214|27.905
Belgrade|Белград|44.797|20.467
Zagreb|Загреб|45.810|15.982
Split|Сплит|43.513|16.460
Ljubljana|Любляна|46.057|14.506
Sarajevo|Сараево|43.856|18.393
Skopje|Скопье|41.998|21.426
Tirana|Тирана|41.328|19.819
Podgorica|Подгорица|42.440|19.259
Chișinău|Кишинёв|47.021|28.854
Tallinn|Таллин|59.427|24.734
Riga|Рига|56.950|24.115
Vilnius|Вильнюс|54.692|25.270
Kaunas|Каунас|54.903|23.924
Kyiv|Киев|50.445|30.533
Kharkiv|Харьков|49.994|36.241
Odesa|Одесса|46.472|30.713
Dnipro|Днепр|48.465|35.036
Lviv|Львов|49.840|24.020
Minsk|Минск|53.902|27.562
Gomel|Гомель|52.432|30.987
Brest|Брест|52.098|23.734
Grodno|Гродно|53.669|23.823
Vitebsk|Витебск|55.190|30.205
Mogilev|Могилёв|53.900|30.331
Moscow|Москва|55.751|37.618
Saint Petersburg|Санкт-Петербург|59.939|30.326
Novosibirsk|Новосибирск|55.025|82.930
Yekaterinburg|Екатеринбург|56.838|60.605
Kazan|Казань|55.796|49.126
Nizhny Novgorod|Нижний Новгород|56.307|43.976
Chelyabinsk|Челябинск|55.160|61.402
Krasnoyarsk|Красноярск|56.010|92.863
Samara|Самара|53.215|50.171
Ufa|Уфа|54.745|55.988
Rostov-on-Don|Ростов-на-Дону|47.232|39.709
Krasnodar|Краснодар|45.040|38.985
Omsk|Омск|54.989|73.348
Voronezh|Воронеж|51.671|39.200
Perm|Пермь|58.010|56.239
Volgograd|Волгоград|48.708|44.493
Saratov|Саратов|51.543|46.014
Tyumen|Тюмень|57.153|65.544
Tolyatti|Тольятти|53.520|49.350
Izhevsk|Ижевск|56.852|53.216
Barnaul|Барнаул|53.347|83.758
Irkutsk|Иркутск|52.287|104.281
Khabarovsk|Хабаровск|48.480|135.092
Vladivostok|Владивосток|43.130|131.916
Yaroslavl|Ярославль|57.626|39.863
Makhachkala|Махачкала|42.973|47.485
Tomsk|Томск|56.485|84.968
Orenburg|Оренбург|51.778|55.107
Kemerovo|Кемерово|55.345|86.087
Ryazan|Рязань|54.619|39.736
Astrakhan|Астрахань|46.348|48.044
Penza|Пенза|53.205|45.008
Lipetsk|Липецк|52.600|39.574
Tula|Тула|54.193|37.617
Kirov|Киров|58.603|49.648
Cheboksary|Чебоксары|56.126|47.251
Kaliningrad|Калининград|54.710|20.502
Bryansk|Брянск|53.254|34.363
Kursk|Курск|51.730|36.183
Ulan-Ude|Улан-Удэ|51.834|107.594
Tver|Тверь|56.859|35.902
Sochi|Сочи|43.595|39.730
Belgorod|Белгород|50.595|36.587
Arkhangelsk|Архангельск|64.545|40.556
Murmansk|Мурманск|68.965|33.085
Surgut|Сургут|61.254|73.406
Stavropol|Ставрополь|45.044|41.969
Grozny|Грозный|43.318|45.698
Yakutsk|Якутск|62.027|129.712
Chita|Чита|52.044|113.489
Almaty|Алматы|43.245|76.920
Astana|Астана|51.135|71.440
Shymkent|Шымкент|42.325|69.597
Karaganda|Караганда|49.807|73.098
Aktobe|Актобе|50.284|57.177
Taraz|Тараз|42.900|71.368
Pavlodar|Павлодар|52.287|76.977
Oskemen|Усть-Каменогорск|49.953|82.618
Semey|Семей|50.411|80.247
Atyrau|Атырау|47.106|51.917
Kostanay|Костанай|53.214|63.632
Kyzylorda|Кызылорда|44.849|65.492
Oral|Уральск|51.218|51.376
Petropavl|Петропавловск|54.866|69.151
Aktau|Актау|43.651|51.170
Kokshetau|Кокшетау|53.284|69.387
Taldykorgan|Талдыкорган|45.018|78.374
Turkistan|Туркестан|43.297|68.252
Ekibastuz|Экибастуз|51.724|75.323
Tashkent|Ташкент|41.311|69.279
Samarkand|Самарканд|39.654|66.966
Bukhara|Бухара|39.775|64.431
Namangan|Наманган|41.001|71.663
Andijan|Андижан|40.783|72.344
Fergana|Фергана|40.386|71.786
Bishkek|Бишкек|42.870|74.600
Osh|Ош|40.519|72.806
Dushanbe|Душанбе|38.560|68.774
Khujand|Худжанд|40.283|69.632
Ashgabat|Ашхабад|37.940|58.380
Tbilisi|Тбилиси|41.715|44.793
Batumi|Батуми|41.637|41.644
Yerevan|Ереван|40.179|44.513
Baku|Баку|40.399|49.867
Istanbul|Стамбул|41.030|28.985
Ankara|Анкара|39.928|32.850
Izmir|Измир|38.423|27.153
Antalya|Анталья|36.897|30.693
Bursa|Бурса|40.193|29.067
Adana|Адана|37.000|35.325
Tel Aviv|Тель-Авив|32.075|34.795
Jerusalem|Иерусалим|31.778|35.215
Haifa|Хайфа|32.794|35.000
Dubai|Дубай|25.205|55.281
Abu Dhabi|Абу-Даби|24.454|54.387
Riyadh|Эр-Рияд|24.704|46.685
Jeddah|Джидда|21.543|39.183
Doha|Доха|25.286|51.513
Kuwait City|Эль-Кувейт|29.366|47.977
Manama|Манама|26.215|50.576
Muscat|Маскат|23.588|58.403
Amman|Амман|31.954|35.911
Beirut|Бейрут|33.884|35.505
Baghdad|Багдад|33.315|44.376
Tehran|Тегеран|35.699|51.389
Cairo|Каир|30.050|31.236
Alexandria|Александрия|31.200|29.929
Casablanca|Касабланка|33.573|-7.600
Rabat|Рабат|34.001|-6.842
Marrakesh|Марракеш|31.630|-8.000
Algiers|Алжир|36.744|3.059
Tunis|Тунис|36.806|10.181
Lagos|Лагос|6.524|3.369
Abuja|Абуджа|9.058|7.485
Accra|Аккра|5.594|-0.197
Dakar|Дакар|14.726|-17.457
Nairobi|Найроби|-1.286|36.817
Addis Ababa|Аддис-Абеба|9.020|38.750
Johannesburg|Йоханнесбург|-26.194|28.047
Cape Town|Кейптаун|-33.945|18.454
Durban|Дурбан|-29.858|31.002
Pretoria|Претория|-25.748|28.219
Tokyo|Токио|35.685|139.750
Osaka|Осака|34.684|135.502
Nagoya|Нагоя|35.171|136.906
Sapporo|Саппоро|43.062|141.354
Fukuoka|Фукуока|33.580|130.402
Seoul|Сеул|37.560|126.988
Busan|Пусан|35.170|129.065
Beijing|Пекин|39.914|116.397
Shanghai|Шанхай|31.230|121.474
Guangzhou|Гуанчжоу|23.129|113.274
Shenzhen|Шэньчжэнь|22.553|114.068
Chengdu|Чэнду|30.660|104.066
Chongqing|Чунцин|29.563|106.551
Hangzhou|Ханчжоу|30.274|120.155
Wuhan|Ухань|30.583|114.290
Xi'an|Сиань|34.265|108.954
Nanjing|Нанкин|32.050|118.780
Tianjin|Тяньцзинь|39.125|117.195
Suzhou|Сучжоу|31.305|120.600
Changsha|Чанша|28.200|112.970
Qingdao|Циндао|36.090|120.370
Xiamen|Сямынь|24.475|118.110
Shenyang|Шэньян|41.800|123.430
Harbin|Харбин|45.760|126.640
Zhengzhou|Чжэнчжоу|34.750|113.650
Kunming|Куньмин|25.040|102.710
Dalian|Далянь|38.910|121.610
Macau|Макао|22.190|113.550
Hong Kong|Гонконг|22.319|114.169
Taipei|Тайбэй|25.043|121.535
Kaohsiung|Гаосюн|22.637|120.311
Bangkok|Бангкок|13.746|100.522
Chiang Mai|Чиангмай|18.788|98.985
Hanoi|Ханой|21.028|105.834
Ho Chi Minh City|Хошимин|10.787|106.691
Manila|Манила|14.590|121.004
Cebu City|Себу|10.326|123.905
Jakarta|Джакарта|-6.200|106.827
Surabaya|Сурабая|-7.277|112.742
Bandung|Бандунг|-6.917|107.619
Denpasar|Денпасар|-8.670|115.213
Singapore|Сингапур|1.332|103.840
Kuala Lumpur|Куала-Лумпур|3.139|101.697
George Town|Джорджтаун|5.404|100.309
Phnom Penh|Пномпень|11.556|104.918
Yangon|Янгон|16.831|96.164
Dhaka|Дакка|23.781|90.403
Kolkata|Калькутта|22.553|88.364
Mumbai|Мумбаи|19.076|72.878
Delhi|Дели|28.634|77.216
Bengaluru|Бангалор|12.972|77.594
Hyderabad|Хайдарабад|17.395|78.477
Chennai|Ченнаи|13.063|80.241
Ahmedabad|Ахмадабад|23.023|72.571
Pune|Пуна|18.520|73.857
Jaipur|Джайпур|26.902|75.797
Colombo|Коломбо|6.907|79.871
Kathmandu|Катманду|27.707|85.324
Karachi|Карачи|24.881|67.040
Lahore|Лахор|31.539|74.334
Islamabad|Исламабад|33.684|73.058
Sydney|Сидней|-33.879|151.199
Melbourne|Мельбурн|-37.814|144.973
Brisbane|Брисбен|-27.470|153.026
Perth|Перт|-31.943|115.857
Adelaide|Аделаида|-34.929|138.601
Canberra|Канберра|-35.291|149.130
Gold Coast|Голд-Кост|-28.007|153.400
Auckland|Окленд|-36.869|174.763
Wellington|Веллингтон|-41.297|174.776
Christchurch|Крайстчерч|-43.532|172.637`;

// Chinese names for the cities people in China look for first; any other city can be typed in English.
const ZH = { Beijing: '北京', Shanghai: '上海', Guangzhou: '广州', Shenzhen: '深圳', Chengdu: '成都', Chongqing: '重庆', Hangzhou: '杭州', Wuhan: '武汉', "Xi'an": '西安', Nanjing: '南京', Tianjin: '天津', Suzhou: '苏州', Changsha: '长沙', Qingdao: '青岛', Xiamen: '厦门', Shenyang: '沈阳', Harbin: '哈尔滨', Zhengzhou: '郑州', Kunming: '昆明', Dalian: '大连', 'Hong Kong': '香港', Macau: '澳门', Taipei: '台北', Kaohsiung: '高雄', Tokyo: '东京', Osaka: '大阪', Seoul: '首尔', Singapore: '新加坡', 'Kuala Lumpur': '吉隆坡', Bangkok: '曼谷', Sydney: '悉尼', Melbourne: '墨尔本', London: '伦敦', Paris: '巴黎', Berlin: '柏林', 'New York': '纽约', 'Los Angeles': '洛杉矶', 'San Francisco': '旧金山', Miami: '迈阿密', Chicago: '芝加哥', Toronto: '多伦多', Vancouver: '温哥华', Moscow: '莫斯科' };
export const CITIES = LIST.split('\n').map((row) => { const [en, ru, lat, lon] = row.split('|'); return { en, ru, zh: ZH[en], lat: +lat, lon: +lon }; });

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/gi, 'l').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ' ').trim();
// Works in English and Russian (and in Chinese for the cities above): exact name first, then the start of the name, then the start of any word.
const ALIAS = { kiev: 'kyiv', xian: 'xi an', macao: 'macau', nyc: 'new york', 'new york city': 'new york', ny: 'new york', la: 'los angeles', sf: 'san francisco', 'saint louis': 'st louis', 'washington dc': 'washington', quebec: 'quebec city', saigon: 'ho chi minh city', bangalore: 'bengaluru', bombay: 'mumbai', calcutta: 'kolkata', newcastle: 'newcastle upon tyne', munchen: 'munich', koln: 'cologne', wien: 'vienna', roma: 'rome', milano: 'milan', lisboa: 'lisbon', moskva: 'moscow', 'st petersburg': 'saint petersburg', homel: 'gomel', hrodna: 'grodno', питер: 'санкт петербург', спб: 'санкт петербург', петербург: 'санкт петербург', мск: 'москва', екб: 'екатеринбург', 'алма ата': 'алматы', 'нур султан': 'астана', караганды: 'караганда', актюбинск: 'актобе', чимкент: 'шымкент' };
export function findCity(text) {
  const han = String(text).trim().replace(/市$/, ''), named = han && CITIES.find((c) => c.zh === han); if (named) return named;
  let q = plain(text); if (!q) return null; q = ALIAS[q] ?? q; if (!q) return null;
  const rows = CITIES.map((c) => [plain(c.en), plain(c.ru), c]);
  return (rows.find((r) => r[0] === q || r[1] === q) ?? (q.length > 2 ? rows.find((r) => r[0].startsWith(q) || r[1].startsWith(q)) ?? rows.find((r) => ` ${r[0]}`.includes(` ${q}`) || ` ${r[1]}`.includes(` ${q}`)) : null))?.[2] ?? null;
}
// Suggestions under the search box: start of the name first, then the start of any word.
export function suggest(text, lang, max = 6) {
  const q = plain(text); if (!q) return [];
  const rows = CITIES.map((c) => ({ c, a: plain(c.en), b: plain(c.ru) })), full = findCity(text);
  const head = rows.filter((r) => r.a.startsWith(q) || r.b.startsWith(q)), word = rows.filter((r) => !head.includes(r) && (` ${r.a}`.includes(` ${q}`) || ` ${r.b}`.includes(` ${q}`)));
  return [...new Set([...(full && ALIAS[q] ? [full] : []), ...head.map((r) => r.c), ...word.map((r) => r.c)])].slice(0, max).map((c) => ({ ...c, name: c[lang] ?? c.en }));
}
// The main city of the visitor's time zone, for the first view: "Asia/Almaty" → Almaty.
export function cityByZone(zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '') {
  const last = zone.split('/').pop().replace(/_/g, ' ');
  return findCity({ Calcutta: 'Kolkata', Kiev: 'Kyiv', Saigon: 'Ho Chi Minh City', Katmandu: 'Kathmandu', Rangoon: 'Yangon', Qyzylorda: 'Kyzylorda', Aqtobe: 'Aktobe', Aqtau: 'Aktau', Qostanay: 'Kostanay' }[last] ?? last);
}
