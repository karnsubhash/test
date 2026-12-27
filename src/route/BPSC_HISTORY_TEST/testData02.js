/**
 * BPSC 72nd CCE (Pre) — Modern India and Bihar history, Set 2 (100 questions).
 * Transcribed from "72nd BPSC prelims Modern India and Bihar history, Set 2
 * (100 questions).pdf" (27 Dec 2026), including its answer key and explanations.
 *
 * Same row shape as testData01.js. Q91 is marked `verify` because the PDF says its
 * source does not confirm the area.
 */
import { buildQuestions, KEY_TEXT } from "./testData01";

const RAW = [
  // 1
  ["Match the Carnatic War with the treaty that ended it:\nList I: (a) First, (b) Second, (c) Third\nList II: (1) Treaty of Paris, (2) Treaty of Aix-la-Chapelle, (3) Treaty of Pondicherry",
    ["a-3, b-2, c-1", "a-2, b-3, c-1", "a-2, b-1, c-3", "a-1, b-3, c-2"], "B",
    "1748, 1754–55 and 1763"],
  // 2
  ["The farman of 1717, often called the ‘Magna Carta’ of the English Company’s trade in India, was",
    ["issued by Farrukhsiyar to a mission led by John Surman", "issued by Farrukhsiyar to a mission led by Sir Thomas Roe", "issued by Aurangzeb to a mission led by John Surman", "issued by Jahangir to a mission led by William Hawkins"], "A",
    "Roe and Hawkins came a century earlier, to Jahangir’s court"],
  // 3
  ["Match the Anglo-Mysore War with its outcome:\nList I: (a) First, (b) Second, (c) Third, (d) Fourth\nList II: (1) Treaty of Seringapatam, (2) Death of Tipu Sultan, (3) Treaty of Madras, (4) Treaty of Mangalore",
    ["a-4, b-3, c-1, d-2", "a-3, b-1, c-4, d-2", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1"], "C",
    "1769, 1784, 1792 and 1799"],
  // 4
  ["The correct order in which these powers accepted Wellesley’s Subsidiary Alliance is",
    ["Mysore, Hyderabad, the Peshwa, Awadh", "Hyderabad, Awadh, Mysore, the Peshwa", "Awadh, Hyderabad, Mysore, the Peshwa", "Hyderabad, Mysore, Awadh, the Peshwa"], "D",
    "1798, 1799, 1801 and 1802"],
  // 5
  ["Which treaty is not correctly matched with the other party?",
    ["Bassein, 1802: Peshwa Baji Rao II", "Yandabo, 1826: Burma", "Sugauli, 1816: the Sikh kingdom", "Salbai, 1782: the Marathas"], "C",
    "The Treaty of Sugauli was with Nepal"],
  // 6
  ["Consider the following statements about the Permanent Settlement of 1793:\n(i) The zamindar was to pay the state ten-elevenths of the rent collected and keep one-eleventh.\n(ii) Under the ‘Sunset Law’, an estate could be sold if revenue was not paid by the due date.\n(iii) The state’s demand could be revised upwards every 30 years.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "The demand was fixed for ever; 30-year revision was a feature of other settlements"],
  // 7
  ["Which author is not correctly matched with a work on India’s economy or condition?",
    ["Dadabhai Naoroji: Poverty and Un-British Rule in India", "Gopal Krishna Gokhale: The Economic History of India", "M. G. Ranade: Essays on Indian Economics", "William Digby: ‘Prosperous’ British India"], "B",
    "The Economic History of India is by R. C. Dutt"],
  // 8
  ["The correct chronological order of these steps in education is",
    ["Macaulay’s Minute, Wood’s Despatch, Indian Universities Act, Hunter Commission", "Wood’s Despatch, Macaulay’s Minute, Hunter Commission, Indian Universities Act", "Macaulay’s Minute, Hunter Commission, Wood’s Despatch, Indian Universities Act", "Macaulay’s Minute, Wood’s Despatch, Hunter Commission, Indian Universities Act"], "D",
    "1835, 1854, 1882 and 1904"],
  // 9
  ["Which of the following took place under Lord William Bentinck?",
    ["The ban on sati", "The campaign against thugi", "The Hindu Widows’ Remarriage Act", "The opening of the first passenger railway"], "E",
    "A and B are both correct; the Widows’ Remarriage Act (1856) and first railway (1853) came later"],
  // 10
  ["Which of the following is not an achievement of Lord Dalhousie’s period?",
    ["The first passenger railway line, from Bombay to Thane", "The setting up of a Public Works Department", "The Post Office Act of 1854", "The opening of universities at Calcutta, Bombay and Madras"], "D",
    "The three universities opened in 1857, under Canning"],
  // 11
  ["Match the peasant movement with a leader:\nList I: (a) Indigo Revolt, 1859–60, (b) Pabna movement, 1873, (c) Moplah (Mappila) rising, 1921, (d) Bardoli Satyagraha, 1928\nList II: (1) Ali Musaliyar, (2) Ishan Chandra Roy, (3) Digambar Biswas, (4) Vallabhbhai Patel",
    ["a-2, b-3, c-1, d-4", "a-3, b-2, c-1, d-4", "a-3, b-1, c-2, d-4", "a-3, b-2, c-4, d-1"], "B",
    "Ishan Chandra Roy led the Pabna movement"],
  // 12
  ["The Faraizi movement of eastern Bengal was founded by one leader and spread by his son. They were, in order,",
    ["Haji Shariatullah and Dudu Miyan", "Dudu Miyan and Haji Shariatullah", "Titu Mir and Dudu Miyan", "Syed Ahmad Barelvi and Titu Mir"], "A",
    "Option B reverses father and son"],
  // 13
  ["Consider the following statements about 1857:\n(i) Mangal Pandey of the 34th Native Infantry attacked officers at Barrackpore in March.\n(ii) The sepoys at Meerut rose on 10 May and marched to Delhi.\n(iii) Hugh Rose recaptured Delhi in September.\nWhich are correct?",
    ["(ii) and (iii) only", "(i) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "Nicholson, not Hugh Rose, led the assault on Delhi"],
  // 14
  ["Match the British officer with the place he is linked with in 1857–58:\nList I: (a) Colin Campbell, (b) Hugh Rose, (c) John Nicholson, (d) Vincent Eyre\nList II: (1) Arrah, (2) Jhansi, (3) Delhi, (4) Lucknow",
    ["a-4, b-3, c-2, d-1", "a-2, b-4, c-3, d-1", "a-4, b-2, c-1, d-3", "a-4, b-2, c-3, d-1"], "D",
    "Hugh Rose fought in Central India, including Jhansi"],
  // 15
  ["Queen Victoria’s Proclamation of 1 November 1858 was read out by",
    ["Lord Dalhousie at Calcutta", "Lord Canning at Allahabad", "Lord Canning at Delhi", "Lord Lytton at Delhi"], "B",
    "The trap is the place: Allahabad, not Delhi or Calcutta"],
  // 16
  ["The correct order in which these associations were founded is",
    ["Landholders’ Society, British Indian Association, Poona Sarvajanik Sabha, Madras Mahajan Sabha", "British Indian Association, Landholders’ Society, Poona Sarvajanik Sabha, Madras Mahajan Sabha", "Landholders’ Society, Poona Sarvajanik Sabha, British Indian Association, Madras Mahajan Sabha", "Landholders’ Society, British Indian Association, Madras Mahajan Sabha, Poona Sarvajanik Sabha"], "A",
    "1838, 1851, 1870 and 1884"],
  // 17
  ["Match the newspaper with the person who started it:\nList I: (a) Bengal Gazette, 1780, (b) Mirat-ul-Akhbar, (c) Kesari, (d) Al-Hilal\nList II: (1) Abul Kalam Azad, (2) Bal Gangadhar Tilak, (3) J. A. Hicky, (4) Raja Rammohan Roy",
    ["a-4, b-3, c-2, d-1", "a-3, b-1, c-2, d-4", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2"], "C",
    "Mirat-ul-Akhbar was Rammohan Roy’s Persian paper"],
  // 18
  ["Which statement about the Indian Councils Acts is incorrect?",
    ["The Act of 1861 let the Viceroy issue ordinances in an emergency", "The Act of 1892 let members discuss the budget", "The Act of 1892 introduced direct elections to the central council", "After the reforms of 1909, S. P. Sinha became the first Indian in the Viceroy’s Executive Council"], "C",
    "The 1892 Act allowed only indirect election, without using the word"],
  // 19
  ["The ‘safety valve’ theory about the birth of the Congress was used to criticise the Moderates by",
    ["Bal Gangadhar Tilak in Gita Rahasya", "Lala Lajpat Rai in Young India", "Mahatma Gandhi in Young India", "Bipin Chandra Pal in New India"], "B",
    "Gandhi’s weekly had the same name, but this was Lajpat Rai’s book"],
  // 20
  ["Which set is correct for the Congress split of 1907?",
    ["Surat; Rash Behari Ghosh presided", "Surat; Rash Behari Bose presided", "Calcutta; Dadabhai Naoroji presided", "Nagpur; Bal Gangadhar Tilak presided"], "A",
    "Rash Behari Ghosh was a Moderate lawyer; Rash Behari Bose was a revolutionary"],
  // 21
  ["Consider the following statements about the Lucknow session of the Congress (1916):\n(i) The Extremists returned to the Congress.\n(ii) In the pact with the Muslim League, the Congress accepted separate electorates.\n(iii) Ambika Charan Mazumdar presided.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 22
  ["Which statement about the Home Rule Leagues is incorrect?",
    ["Tilak’s League was set up in April 1916, before Annie Besant’s", "Besant’s League worked only in Maharashtra and Karnataka, and Tilak’s in the rest of India", "The idea was influenced by the Irish movement", "Besant’s internment in 1917 led to protests across India"], "B",
    "It is the reverse: Tilak’s League had the smaller area"],
  // 23
  ["Which set is correct for the founding of the All-India Muslim League?",
    ["Lucknow, 1906; Aga Khan was the first president", "Dacca, 1905; Nawab Salimullah was the first president", "Dacca, 1906; Aga Khan was the first president", "Dacca, 1906; Muhammad Ali Jinnah was the first president"], "C",
    "Nawab Salimullah hosted the meeting; Aga Khan was the first president"],
  // 24
  ["Under the dyarchy of 1919, which provincial subject(s) was/were ‘transferred’ to Indian ministers?",
    ["Education", "Public health", "Police", "Land revenue"], "E",
    "A and B are both correct; police and land revenue were ‘reserved’"],
  // 25
  ["Which statement about the Jallianwala Bagh massacre is incorrect?",
    ["It took place on Baisakhi day, 13 April 1919", "The arrest of Saifuddin Kitchlew and Dr Satyapal had caused anger in Amritsar", "Rabindranath Tagore gave up his knighthood in protest", "Udham Singh shot dead General Reginald Dyer in London in 1940"], "D",
    "He shot Michael O’Dwyer, the former Lieutenant-Governor; Dyer had died in 1927"],
  // 26
  ["The Non-Cooperation programme was accepted by the Congress at two sessions in 1920. The places and presidents were, in order,",
    ["Calcutta (Lala Lajpat Rai) and Nagpur (C. Vijayaraghavachariar)", "Nagpur (Lala Lajpat Rai) and Calcutta (C. Vijayaraghavachariar)", "Calcutta (C. R. Das) and Nagpur (Mahatma Gandhi)", "Amritsar (Motilal Nehru) and Nagpur (C. Vijayaraghavachariar)"], "A",
    "A special session in September, then the annual session in December"],
  // 27
  ["Who gave up a leading law practice during the Non-Cooperation Movement?",
    ["C. R. Das", "Motilal Nehru", "Muhammad Ali Jinnah", "Tej Bahadur Sapru"], "E",
    "A and B are both correct; Jinnah and Sapru opposed the movement"],
  // 28
  ["Who was involved in the Kakori train action of 1925 but was not hanged for it?",
    ["Ram Prasad Bismil", "Chandrashekhar Azad", "Ashfaqulla Khan", "Rajendra Nath Lahiri"], "B",
    "Azad escaped and was never caught"],
  // 29
  ["The bombs thrown in the Central Legislative Assembly on 8 April 1929 are correctly described by which option?",
    ["Bhagat Singh and Rajguru, to avenge Lala Lajpat Rai", "Bhagat Singh and Sukhdev, against the Simon Commission", "Bhagat Singh and Batukeshwar Dutt, against the Public Safety and Trade Disputes Bills", "Chandrashekhar Azad and Batukeshwar Dutt, against the Rowlatt Act"], "C",
    "Rajguru and Sukhdev were hanged with Bhagat Singh in the Saunders case"],
  // 30
  ["The correct chronological order is",
    ["Nehru Report, appointment of the Simon Commission, Jinnah’s Fourteen Points, Purna Swaraj resolution", "Appointment of the Simon Commission, Jinnah’s Fourteen Points, Nehru Report, Purna Swaraj resolution", "Appointment of the Simon Commission, Nehru Report, Purna Swaraj resolution, Jinnah’s Fourteen Points", "Appointment of the Simon Commission, Nehru Report, Jinnah’s Fourteen Points, Purna Swaraj resolution"], "D",
    "November 1927, August 1928, March 1929 and December 1929"],
  // 31
  ["Consider the following statements about the Nehru Report of 1928:\n(i) Motilal Nehru chaired the committee.\n(ii) It rejected separate electorates and proposed joint electorates with some reserved seats.\n(iii) It demanded complete independence and rejected dominion status.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "A",
    "It asked for dominion status, which younger leaders opposed"],
  // 32
  ["Which statement about the Lahore session of the Congress (1929) is incorrect?",
    ["Jawaharlal Nehru presided", "Purna Swaraj was declared the goal", "It decided that the Congress would attend the First Round Table Conference", "26 January 1930 was fixed for observing Independence Day"], "C",
    "The Congress decided to stay away from it"],
  // 33
  ["Match the Congress session with its feature:\nList I: (a) Lahore, 1929, (b) Karachi, 1931, (c) Faizpur, 1936, (d) Haripura, 1938\nList II: (1) First session held in a village, (2) Resolution on Fundamental Rights, Patel presiding, (3) Subhas Bose presiding, (4) Purna Swaraj resolution",
    ["a-4, b-1, c-2, d-3", "a-4, b-2, c-1, d-3", "a-2, b-4, c-1, d-3", "a-4, b-2, c-3, d-1"], "B",
    "Faizpur was the first village session; Nehru presided"],
  // 34
  ["What did the Poona Pact of September 1932 do for the Depressed Classes in the provinces?",
    ["It kept separate electorates and raised their seats from 71 to 147", "It ended separate electorates and cut their seats from 147 to 71", "It ended both separate electorates and reserved seats", "It ended separate electorates and raised their reserved seats from 71 to 147"], "D",
    "Reserved seats rose, but within a joint electorate"],
  // 35
  ["Match the leader with the area or event of the Civil Disobedience years:\nList I: (a) North-West Frontier Province, (b) Raid on the Dharasana salt works, (c) Salt march in Malabar, (d) Naga resistance in the north-east\nList II: (1) K. Kelappan, (2) Khan Abdul Ghaffar Khan, (3) Sarojini Naidu, (4) Rani Gaidinliu",
    ["a-2, b-3, c-1, d-4", "a-3, b-2, c-1, d-4", "a-2, b-1, c-3, d-4", "a-2, b-3, c-4, d-1"], "A",
    "Sarojini Naidu led at Dharasana after Gandhi’s arrest"],
  // 36
  ["In which province(s) did the Congress not form a ministry after the 1937 elections?",
    ["Punjab", "Bengal", "Bihar", "Madras"], "E",
    "A and B are both correct"],
  // 37
  ["Which statement about the Government of India Act, 1935 is incorrect?",
    ["It provided for a Federal Court", "It gave residuary powers to the provinces", "It separated Burma from India", "It divided subjects into Federal, Provincial and Concurrent lists"], "B",
    "Residuary powers went to the Governor-General"],
  // 38
  ["Consider the following statements about the Tripuri crisis of 1939:\n(i) Subhas Bose defeated Pattabhi Sitaramayya in the election for president.\n(ii) Bose resigned, and Rajendra Prasad took his place.\n(iii) Bose then formed the Forward Bloc.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 39
  ["The correct chronological order is",
    ["Lahore (Pakistan) Resolution, resignation of Congress ministries, August Offer, Cripps Mission", "Resignation of Congress ministries, August Offer, Lahore (Pakistan) Resolution, Cripps Mission", "Resignation of Congress ministries, Lahore (Pakistan) Resolution, August Offer, Cripps Mission", "Resignation of Congress ministries, Lahore (Pakistan) Resolution, Cripps Mission, August Offer"], "C",
    "October 1939, March 1940, August 1940 and March 1942"],
  // 40
  ["Match the parallel government of 1942 with its leader:\nList I: (a) Ballia, (b) Tamluk, (c) Satara\nList II: (1) Nana Patil, (2) Chittu Pandey, (3) Satish Chandra Samanta",
    ["a-2, b-3, c-1", "a-3, b-2, c-1", "a-2, b-1, c-3", "a-1, b-3, c-2"], "A",
    "The Satara government was called the Prati Sarkar"],
  // 41
  ["Which pair is correct for the Quit India Movement?",
    ["Usha Mehta: hoisted the flag at Gowalia Tank on 9 August 1942", "Usha Mehta: ran the secret Congress Radio", "Aruna Asaf Ali: led the parallel government at Tamluk", "Matangini Hazra: ran the secret Congress Radio"], "B",
    "Aruna Asaf Ali hoisted the flag; Matangini Hazra was shot at Tamluk"],
  // 42
  ["The Simla Conference of 1945, called by Lord Wavell, broke down mainly because",
    ["the Congress refused to attend", "Gandhi demanded immediate Partition", "Jinnah insisted that the Muslim League alone should name all Muslim members of the Council", "the British withdrew the plan after losing the war in Burma"], "C",
    "The Congress wanted to name Muslim members too"],
  // 43
  ["Which description of the Royal Indian Navy revolt is correct?",
    ["February 1945; began on HMIS Talwar at Karachi", "August 1946; began on HMIS Hindustan at Bombay", "February 1946; began at Madras and was led by the INA", "February 1946; began at HMIS Talwar in Bombay and ended after Patel and Jinnah advised surrender"], "D",
    "HMIS Talwar was a shore signals school in Bombay"],
  // 44
  ["Which statement about the Cabinet Mission of 1946 is incorrect?",
    ["It accepted the demand for a separate sovereign Pakistan", "Its members were Pethick-Lawrence, Stafford Cripps and A. V. Alexander", "It proposed a weak centre and three groups of provinces", "Its plan led to the election of the Constituent Assembly"], "A",
    "It rejected a sovereign Pakistan and proposed one Union"],
  // 45
  ["The correct chronological order is",
    ["Attlee’s statement of 20 February, Direct Action Day, Mountbatten Plan, Indian Independence Act", "Direct Action Day, Attlee’s statement of 20 February, Mountbatten Plan, Indian Independence Act", "Direct Action Day, Mountbatten Plan, Attlee’s statement of 20 February, Indian Independence Act", "Direct Action Day, Attlee’s statement of 20 February, Indian Independence Act, Mountbatten Plan"], "B",
    "August 1946, February 1947, June 1947 and July 1947"],
  // 46
  ["When the Constituent Assembly met in December 1946, its temporary chairman and then its permanent president were",
    ["Rajendra Prasad and B. R. Ambedkar", "Rajendra Prasad and Sachchidananda Sinha", "Sachchidananda Sinha and Rajendra Prasad", "J. B. Kripalani and Rajendra Prasad"], "C",
    "Both men were from Bihar"],
  // 47
  ["Match the slogan with the person linked with it:\nList I: (a) ‘Inquilab Zindabad’ (first use), (b) ‘Swaraj is my birthright’, (c) ‘Dilli Chalo’, (d) ‘Divide and Quit’\nList II: (1) Muhammad Ali Jinnah, (2) Subhas Chandra Bose, (3) Hasrat Mohani, (4) Bal Gangadhar Tilak",
    ["a-4, b-3, c-2, d-1", "a-3, b-2, c-4, d-1", "a-3, b-4, c-1, d-2", "a-3, b-4, c-2, d-1"], "D",
    "Bhagat Singh made ‘Inquilab Zindabad’ popular, but Hasrat Mohani used it first"],
  // 48
  ["Which book is not correctly matched with its author?",
    ["India Wins Freedom: Abul Kalam Azad", "Hind Swaraj: Mahatma Gandhi", "A Nation in Making: Dadabhai Naoroji", "The Discovery of India: Jawaharlal Nehru"], "C",
    "A Nation in Making is by Surendranath Banerjea"],
  // 49
  ["Which organisation(s) was/were founded in 1875?",
    ["Arya Samaj", "Theosophical Society", "Prarthana Samaj", "Ramakrishna Mission"], "E",
    "A and B are both correct; Prarthana Samaj is 1867 and Ramakrishna Mission 1897"],
  // 50
  ["Match the organisation for social reform with its founder or guide:\nList I: (a) SNDP Yogam, (b) Self-Respect Movement, (c) Harijan Sevak Sangh, (d) Bahishkrit Hitakarini Sabha\nList II: (1) B. R. Ambedkar, (2) Mahatma Gandhi, (3) Sree Narayana Guru, (4) E. V. Ramasamy",
    ["a-4, b-3, c-2, d-1", "a-3, b-4, c-2, d-1", "a-3, b-4, c-1, d-2", "a-3, b-2, c-4, d-1"], "B",
    "The SNDP Yogam was founded in Kerala in 1903"],
  // 51
  ["Which event does not belong to Lord Curzon’s viceroyalty?",
    ["The Police Commission of 1902", "The Indian Universities Act, 1904", "The Ancient Monuments Preservation Act, 1904", "The Ilbert Bill controversy"], "D",
    "The Ilbert Bill (1883) belongs to Lord Ripon"],
  // 52
  ["The shift of the capital from Calcutta to Delhi was announced, and New Delhi was later inaugurated, in",
    ["1911 under Lord Hardinge and 1931 under Lord Irwin", "1911 under Lord Minto and 1931 under Lord Willingdon", "1912 under Lord Hardinge and 1929 under Lord Irwin", "1905 under Lord Curzon and 1931 under Lord Irwin"], "A",
    "The announcement was at the Delhi Durbar of December 1911"],
  // 53
  ["Which statement about revolutionaries abroad is incorrect?",
    ["Madam Cama unfurled an Indian flag at Stuttgart in 1907", "The Ghadar newspaper was started at San Francisco", "Shyamji Krishna Varma founded India House in Paris", "Madan Lal Dhingra shot Curzon Wyllie in London"], "C",
    "India House was in London"],
  // 54
  ["The Komagata Maru was turned back in 1914 from one port, and its passengers were later fired upon at another. The organiser and the two places were",
    ["Baba Gurdit Singh; San Francisco and Bombay", "Baba Gurdit Singh; Vancouver and Budge Budge", "Lala Har Dayal; Vancouver and Budge Budge", "Sohan Singh Bhakna; Vancouver and Madras"], "B",
    "Budge Budge is near Calcutta"],
  // 55
  ["The first session of the All India Trade Union Congress was held at",
    ["Bombay in 1920, with Lala Lajpat Rai as president", "Bombay in 1918, with N. M. Joshi as president", "Calcutta in 1920, with C. R. Das as president", "Madras in 1918, with B. P. Wadia as president"], "A",
    "N. M. Joshi was a founder, but Lajpat Rai presided"],
  // 56
  ["Which woman revolutionary/revolutionaries worked with Surya Sen’s Chittagong group?",
    ["Pritilata Waddedar", "Kalpana Datta", "Bina Das", "Kanaklata Barua"], "E",
    "A and B are both correct; Bina Das fired at the Governor of Bengal in Calcutta"],
  // 57
  ["Which of these was not a brigade or regiment of the INA under Subhas Bose?",
    ["Gandhi Brigade", "Nehru Brigade", "Rani of Jhansi Regiment", "Patel Brigade"], "D",
    "There were also Azad and Subhas Brigades"],
  // 58
  ["Who was Congress president, and who was the British Prime Minister, on 15 August 1947?",
    ["Jawaharlal Nehru and Winston Churchill", "Abul Kalam Azad and Clement Attlee", "J. B. Kripalani and Clement Attlee", "Vallabhbhai Patel and Clement Attlee"], "C",
    "Attlee’s Labour government had replaced Churchill’s in 1945"],
  // 59
  ["The correct chronological order is",
    ["Accession of Jammu and Kashmir, Junagadh referendum, Police Action in Hyderabad", "Junagadh referendum, accession of Jammu and Kashmir, Police Action in Hyderabad", "Accession of Jammu and Kashmir, Police Action in Hyderabad, Junagadh referendum", "Police Action in Hyderabad, accession of Jammu and Kashmir, Junagadh referendum"], "A",
    "October 1947, February 1948 and September 1948"],
  // 60
  ["Who was Secretary of the States Department and worked with Patel on merging the princely states?",
    ["K. M. Munshi", "V. P. Menon", "V. K. Krishna Menon", "B. N. Rau"], "B",
    "B. N. Rau was the constitutional adviser"],
  // 61
  ["Match the ancient city with the present-day place:\nList I: (a) Champa, (b) Rajagriha, (c) Vaishali, (d) Pataliputra\nList II: (1) Patna, (2) Basarh, (3) Near Bhagalpur, (4) Rajgir",
    ["a-3, b-2, c-4, d-1", "a-2, b-4, c-3, d-1", "a-3, b-4, c-2, d-1", "a-4, b-3, c-2, d-1"], "C",
    "Champa was the capital of Anga"],
  // 62
  ["Chirand, known for its Neolithic remains and large number of bone tools, is in which district?",
    ["Saran", "Rohtas", "Vaishali", "Gaya"], "A",
    "It stands on the Ganga near Chhapra"],
  // 63
  ["Consider the following statements about Bimbisara:\n(i) He gained part of Kashi as dowry through his marriage to Kosala Devi.\n(ii) He sent his physician Jivaka to treat Pradyota of Avanti.\n(iii) He was also known as Shrenika.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 64
  ["The founder of the Nanda dynasty and the Nanda ruler at the time of Alexander’s invasion were, in order,",
    ["Dhana Nanda and Mahapadma Nanda", "Mahapadma Nanda and Dhana Nanda", "Mahapadma Nanda and Kalashoka", "Shishunaga and Dhana Nanda"], "B",
    "Dhana Nanda was overthrown by Chandragupta Maurya"],
  // 65
  ["The First Jain Council is linked with",
    ["Vallabhi, under Devardhi Kshamashramana", "Pataliputra, under Bhadrabahu", "Pataliputra, under Sthulabhadra", "Vaishali, under Sthulabhadra"], "C",
    "Bhadrabahu had gone south; Vallabhi was the later council"],
  // 66
  ["The First Buddhist Council is traditionally said to have met in the",
    ["Saptaparni cave, Rajagriha", "Barabar caves, Gaya", "Ashokarama monastery, Pataliputra", "Kundalavana monastery, Kashmir"], "A",
    "Kundalavana is linked with the Fourth Council"],
  // 67
  ["Which place(s) in the Champaran region has/have an Ashokan pillar?",
    ["Lauriya Nandangarh", "Rampurva", "Topra", "Sanchi"], "E",
    "A and B are both correct; Topra’s pillar was moved to Delhi"],
  // 68
  ["Which statement about the Barabar and Nagarjuni caves is incorrect?",
    ["They are cut into granite and have highly polished inner walls", "The Lomas Rishi cave has a carved, arched doorway", "Ashoka gave caves at Barabar to the Ajivikas", "Kanishka gave the Nagarjuni caves to the Jains"], "D",
    "Dasharatha, Ashoka’s grandson, gave the Nagarjuni caves to the Ajivikas"],
  // 69
  ["The Didarganj Yakshi, found at Patna in 1917, is made of",
    ["red sandstone from Mathura", "polished Chunar sandstone", "black basalt", "bronze"], "B",
    "It has the bright Mauryan-style polish"],
  // 70
  ["The Mahabodhi Temple Complex and Nalanda Mahavihara became UNESCO World Heritage Sites in, in order,",
    ["2002 and 2016", "2016 and 2002", "2004 and 2014", "2002 and 2010"], "A",
    "Option B reverses the two years"],
  // 71
  ["The scholar who went from Vikramshila to Tibet in the 11th century and helped revive Buddhism there was",
    ["Shantarakshita", "Padmasambhava", "Atisha Dipankara", "Nagarjuna"], "C",
    "Shantarakshita and Padmasambhava went in the 8th century"],
  // 72
  ["Which statement about the Karnat dynasty of Mithila is incorrect?",
    ["It ruled from Simraungadh", "It encouraged learning and the use of Maithili", "It came before the Oiniwar dynasty in Mithila", "Harisimhadeva founded it and Nanyadeva was its last important ruler"], "D",
    "It is the reverse: Nanyadeva founded it and Harisimhadeva came last"],
  // 73
  ["The poet Vidyapati is best known for which set?",
    ["Maithili love songs; Kirtilata; the patronage of Shiva Simha of the Oiniwar dynasty", "Bhojpuri plays; Kirtilata; the patronage of Sher Shah", "Maithili love songs; Gita Govinda; the patronage of Nanyadeva", "Magahi songs; Varna Ratnakara; the patronage of Harisimhadeva"], "A",
    "Varna Ratnakara is by Jyotirishwar Thakur, and Gita Govinda by Jayadeva"],
  // 74
  ["The hilltop tomb of Malik Ibrahim Baya (Bayu), a 14th-century governor of Bihar, is at",
    ["Maner", "Biharsharif", "Sasaram", "Munger"], "B",
    "It stands on the hill known as Bari Pahari or Pir Pahari"],
  // 75
  ["What did Sher Shah do for Patna in about 1541?",
    ["He destroyed its fort and moved the capital to Munger", "He renamed it Azimabad", "He built a fort there and revived it as the chief city of Bihar in place of Biharsharif", "He gave it to the Portuguese as a trading post"], "C",
    "The name Azimabad came much later"],
  // 76
  ["Patna was renamed Azimabad after",
    ["Azam Khan, a son of Sher Shah", "Azam Shah, the eldest son of Akbar", "Alamgir, the title of Aurangzeb", "Prince Azim-us-Shan, a grandson of Aurangzeb"], "D",
    "He was governor here in the early 18th century"],
  // 77
  ["The Sikh Guru born at Patna in 1666, and his father, were",
    ["Guru Gobind Singh and Guru Tegh Bahadur", "Guru Tegh Bahadur and Guru Hargobind", "Guru Gobind Singh and Guru Har Rai", "Guru Har Krishan and Guru Har Rai"], "A",
    "Takht Sri Harmandir Sahib marks the birthplace"],
  // 78
  ["The Golghar at Patna was built in 1786 as",
    ["a watchtower, by Captain John Garstin after the Battle of Buxar", "a granary, by Captain John Garstin after the famine of 1770", "an opium store, by the Dutch Company", "a granary, by Lord Cornwallis’s order after the famine of 1866"], "B",
    "It was built in the time of Warren Hastings’s successors, on orders given after the famine"],
  // 79
  ["Consider the following statements about 1857 in Bihar:\n(i) William Tayler was the Commissioner of Patna.\n(ii) Vincent Eyre relieved the British besieged at Arrah.\n(iii) The sepoys at Danapur rose before the outbreak at Meerut.\nWhich are correct?",
    ["(i) and (iii) only", "(ii) and (iii) only", "(i) and (ii) only", "(i), (ii) and (iii)"], "C",
    "Danapur rose on 25 July 1857, after Meerut"],
  // 80
  ["Who led the Wahabi movement from its centre at Patna?",
    ["Wilayat Ali", "Inayat Ali", "Kunwar Singh", "Amar Singh"], "E",
    "A and B are both correct; they were brothers of the Sadiqpur family"],
  // 81
  ["The Bihar Times, started in 1894 to press for a separate province, is linked with",
    ["Sachchidananda Sinha and Mahesh Narayan", "Rajendra Prasad and Mazharul Haque", "Guru Prasad Sen and Rajendra Prasad", "Hasan Imam and Shri Krishna Singh"], "A",
    "Mahesh Narayan was its editor"],
  // 82
  ["Rajendra Prasad helped organise the first Bihari Students’ Conference at",
    ["Gaya in 1908", "Calcutta in 1906", "Muzaffarpur in 1912", "Patna in 1906"], "D",
    "He was still a student in Calcutta"],
  // 83
  ["Which set is correct for the Muzaffarpur bomb case of 1908?",
    ["Khudiram Bose and Bhagat Singh; the target was Douglas Kingsford", "Khudiram Bose and Prafulla Chaki; the target was William Tayler", "Khudiram Bose and Prafulla Chaki; the target was Douglas Kingsford", "Aurobindo Ghosh and Prafulla Chaki; the target was Andrew Fraser"], "C",
    "The bomb killed two British women by mistake"],
  // 84
  ["What share of the illegal dues did the Champaran planters agree to refund, and who chaired the inquiry committee?",
    ["50 per cent; Frank Sly", "25 per cent; Frank Sly", "25 per cent; William Tayler", "100 per cent; Edward Gait"], "B",
    "Gandhi accepted the smaller refund because it broke the planters’ prestige"],
  // 85
  ["When Bihar Vidyapith opened in February 1921, its first chancellor and vice-chancellor were",
    ["Rajendra Prasad and Mazharul Haque", "Mahatma Gandhi and Rajendra Prasad", "Braj Kishore Prasad and Mazharul Haque", "Mazharul Haque and Braj Kishore Prasad"], "D",
    "Rajendra Prasad was principal of the National College"],
  // 86
  ["Baikunth Shukla was hanged at Gaya in 1934 for killing",
    ["Phanindra Nath Ghosh, an approver in the Lahore Conspiracy Case", "J. P. Saunders, a police officer at Lahore", "William Tayler, the Commissioner of Patna", "W. S. Irwin, an indigo planter"], "A",
    "Ghosh’s evidence had helped to convict Bhagat Singh and others"],
  // 87
  ["Consider the following statements about the Bihar earthquake of 15 January 1934:\n(i) Gandhi called it a divine punishment for the sin of untouchability.\n(ii) Rabindranath Tagore publicly disagreed with this view.\n(iii) Rajendra Prasad, just out of jail, led relief work.\nWhich are correct?",
    ["(i) and (ii) only", "(ii) and (iii) only", "(i) and (iii) only", "(i), (ii) and (iii)"], "D",
    "All three statements are correct"],
  // 88
  ["Match the Bakasht struggle with its leader:\nList I: (a) Barahiya Tal, (b) Reora (Gaya), (c) Amwari (Saran)\nList II: (1) Rahul Sankrityayan, (2) Karyanand Sharma, (3) Yadunandan Sharma",
    ["a-3, b-2, c-1", "a-2, b-3, c-1", "a-2, b-1, c-3", "a-1, b-3, c-2"], "B",
    "Rahul Sankrityayan led at Amwari"],
  // 89
  ["Who escaped from Hazaribagh Jail with Jayaprakash Narayan in November 1942?",
    ["Yogendra Shukla", "Suraj Narayan Singh", "Karpoori Thakur", "Jagjivan Ram"], "E",
    "A and B are both correct; there were six escapees"],
  // 90
  ["Tara Rani Srivastava, who kept marching with the flag after her husband was shot in August 1942, belonged to the district now called",
    ["Gaya", "Darbhanga", "Siwan", "Bhagalpur"], "C",
    "Her husband was Phulendu Babu; Siwan was then part of Saran"],
  // 91
  ["The ‘Siyaram Dal’ of the Quit India years was an armed underground group active mainly around",
    ["Champaran", "Shahabad", "Ranchi", "Bhagalpur"], "D",
    "It was named after its leader, Siyaram Singh", true],
  // 92
  ["The president of the Adivasi Mahasabha who also captained India’s Olympic hockey team in 1928 was",
    ["Jaipal Singh Munda", "Birsa Munda", "Dhyan Chand", "Jatra Bhagat"], "A",
    "He later led the Jharkhand Party"],
  // 93
  ["Which statement about zamindari abolition in Bihar is incorrect?",
    ["The Bihar Land Reforms Act was passed in 1950", "Maharaja Kameshwar Singh of Darbhanga challenged it in court", "The Supreme Court struck it down for good, and it was never enforced", "The First Constitutional Amendment and the Ninth Schedule protected such laws"], "C",
    "The First Amendment (1951) saved it, and the Supreme Court largely upheld it in 1952"],
  // 94
  ["Jayaprakash Narayan called for Sampoorna Kranti (Total Revolution) on",
    ["26 June 1975 at Ramlila Maidan, Delhi", "5 June 1974 at Gandhi Maidan, Patna", "18 March 1974 at Gaya", "5 June 1975 at Gandhi Maidan, Patna"], "B",
    "The Emergency came a year later, in June 1975"],
  // 95
  ["The first Governor of Bihar after independence was",
    ["Jairamdas Daulatram", "Zakir Husain", "Madhav Shrihari Aney", "Sir Maurice Hallett"], "A",
    "Aney followed him in 1948"],
  // 96
  ["Which statement about Rajendra Prasad is incorrect?",
    ["He presided over the Bombay session of the Congress in 1934", "He wrote India Divided", "He served two terms as President of India", "He was born at Sitab Diara"], "D",
    "Rajendra Prasad was born at Ziradei; Sitab Diara was JP’s birthplace"],
  // 97
  ["The leaders Jagjivan Ram, Rajendra Prasad and Jayaprakash Narayan were born, in order, at",
    ["Ziradei, Chandwa and Sitab Diara", "Chandwa, Sitab Diara and Ziradei", "Chandwa, Ziradei and Sitab Diara", "Sitab Diara, Ziradei and Chandwa"], "C",
    "Chandwa is near Arrah and Ziradei is in Siwan"],
  // 98
  ["Which portfolio did Jagjivan Ram hold in the Interim Government of 1946?",
    ["Railways", "Labour", "Food and Agriculture", "Defence"], "B",
    "Food and Agriculture was Rajendra Prasad’s portfolio"],
  // 99
  ["Which paper is not correctly matched with the person linked with it?",
    ["Lok Sangrah: Mazharul Haque", "Desh: Rajendra Prasad", "The Behar Herald: Guru Prasad Sen", "Hunkar: Swami Sahajanand Saraswati"], "A",
    "Lok Sangrah was Swami Sahajanand’s paper"],
  // 100
  ["The correct chronological order of these events in Bihar is",
    ["Patna University, Patna High Court, Bihar Vidyapith, great earthquake, separation of Orissa", "Patna High Court, Bihar Vidyapith, Patna University, great earthquake, separation of Orissa", "Patna High Court, Patna University, Bihar Vidyapith, great earthquake, separation of Orissa", "Patna High Court, Patna University, Bihar Vidyapith, separation of Orissa, great earthquake"], "C",
    "1916, 1917, 1921, 1934 and 1936"],
];

const subjectOf = (id) =>
  id <= 30 ? "Modern India, part 1" : id <= 60 ? "Modern India, part 2" : "History of Bihar";

export const TEST = {
  id: "bpsc72-hist02",
  title: "BPSC 72nd CCE (Pre) · History Set 2 · Modern India & Bihar",
  subtitle: "60 on Modern India, 40 on the history of Bihar · 100 questions · 100 marks",
  durationMin: 80,
  keyText: `${KEY_TEXT} One question tagged verify should be cross-checked.`,
  questions: buildQuestions(RAW, 1, subjectOf),
};

export default TEST;
