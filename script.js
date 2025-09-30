const sentenceData = [
    { simple: "1. Children use smartphones too much, so their study time decreases.", complex: "Since children excessively utilise smartphones, a direct consequence is the decline in their academic engagement." },
    { simple: "2. Governments must make new laws to stop pollution, or the air quality will get worse.", complex: "Unless stringent legislation is enacted by governments to curb pollution, air quality will inevitably deteriorate." },
    { simple: "3. Many people move to big cities because they hope to find better jobs.", complex: "The mass migration of individuals towards urban centres stems from the aspiration to secure superior employment opportunities." },
    { simple: "4. Learning a second language is hard, but it offers many cultural benefits.", complex: "Notwithstanding the inherent difficulties of acquiring a second language, it confers significant cultural advantages." },
    { simple: "5. Companies want to hire foreign workers who have special skills.", complex: "Corporations seek to recruit skilled overseas workers who possess specialized expertise." },
    { simple: "6. When the government built the new factory, they destroyed many ancient trees.", complex: "The construction of the new industrial facility resulted in the destruction of numerous ancient trees." },
    { simple: "7. People can now work from home easily, and this saves them time and money.", complex: "The modern convenience of telecommuting facilitates significant savings in both time and expenditure for employees." },
    { simple: "8. It is necessary for young people to do volunteer work.", complex: "Mandatory participation in voluntary work is deemed essential for the development of young adults." },
    { simple: "9. Rich countries should give more money to poor countries to improve healthcare.", complex: "Developed nations ought to allocate greater financial resources to developing counterparts with a view to enhancing public health infrastructure." },
    { simple: "10. Universities mainly teach theory, so graduates sometimes lack practical experience.", complex: "As universities primarily focus on theoretical instruction, graduates are occasionally found to be deficient in hands-on expertise." },
    { simple: "11. New technology helps doctors treat sick people better.", complex: "With the advent of novel technologies, physicians are now better equipped to administer effective treatment to patients." },
    { simple: "12. We must protect historical buildings because they show us our past.", complex: "Historical architecture warrants protection, primarily because it serves as tangible evidence of our heritage." },
    { simple: "13. The ice caps are melting quickly because of global warming.", complex: "The rapid dissolution of the polar ice caps is directly attributable to the phenomenon of global warming." },
    { simple: "14. People often worry that foreign culture will hurt their own traditional values.", complex: "There is frequent apprehension that an influx of foreign cultural elements might erode indigenous traditions and values." },
    { simple: "15. Many companies now use robots to do simple jobs.", complex: "A substantial number of corporations now deploy robotics for the execution of rudimentary tasks." },
    { simple: "16. Students who study subjects they like usually get better grades.", complex: "Students whose academic pursuits align with their genuine interests typically achieve superior scholastic outcomes." },
    { simple: "17. Governments must control the media, or people might believe false news.", complex: "Were governments to neglect regulation of the media, the public could be susceptible to misinformation." },
    { simple: "18. We should tax cars that use petrol because they cause a lot of pollution.", complex: "Charging higher duties on petrol-powered vehicles is advisable, given their substantial contribution to atmospheric contamination." },
    { simple: "19. If people learn computer skills, they will find jobs more easily.", complex: "Mastery of digital literacy skills correlates strongly with enhanced employment prospects." },
    { simple: "20. The world is connected now, which is good for trade between nations.", complex: "Global interconnectedness has proven beneficial, facilitating international commerce between nations." },
    { simple: "21. Teachers should give students less homework so they can spend time on other activities.", complex: "It is suggested that educators curtail the volume of homework assigned so students can dedicate time to extracurricular pursuits." },
    { simple: "22. It is difficult for old people to learn new skills.", complex: "Elderly citizens often encounter considerable obstacles when attempting to assimilate novel competencies." },
    { simple: "23. When we use the internet, we must worry about our private information being stolen.", complex: "Concerns over the theft of personal data invariably accompany the frequent use of online platforms." },
    { simple: "24. We must protect animals in danger before they disappear forever.", complex: "The conservation of endangered species is imperative before they face irreversible extinction." },
    { simple: "25. Because of free trade, prices are lower, and consumers have more choices.", complex: "The liberalization of trade has led to a dual benefit: reduced commodity prices and a wider array of consumer choices." },
];

const dragDropArea = document.getElementById('drag-drop-area');
const scoreDisplay = document.getElementById('score');
const checkBtn = document.getElementById('check-btn');
const resetBtn = document.getElementById('reset-btn');

let currentScore = 0;

// Hàm xáo trộn mảng (Fisher-Yates)
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }
    return array;
}

// Khởi tạo Game
function initializeGame() {
    dragDropArea.innerHTML = ''; // Xóa nội dung cũ
    currentScore = 0;
    updateScore();

    // 1. Tạo bản sao dữ liệu và thêm ID
    const indexedData = sentenceData.map((item, index) => ({
        ...item,
        id: index + 1 // ID cho việc kiểm tra
    }));

    // 2. Xáo trộn các câu phức tạp (Draggable items)
    const complexSentences = shuffle(indexedData.map(item => ({ text: item.complex, id: item.id })));

    // 3. Xây dựng giao diện
    indexedData.forEach((pair, index) => {
        const pairDiv = document.createElement('div');
        pairDiv.classList.add('sentence-pair');

        // Câu Đơn giản (Drop Zone)
        const simpleDiv = document.createElement('div');
        simpleDiv.classList.add('simple-sentence');
        simpleDiv.innerHTML = `<h3>Câu Gốc ${pair.id}:</h3>${pair.simple}`;
        
        const dropZone = document.createElement('div');
        dropZone.classList.add('drop-zone');
        dropZone.setAttribute('data-target-id', pair.id); // ID mục tiêu
        simpleDiv.appendChild(dropZone);

        pairDiv.appendChild(simpleDiv);
        dragDropArea.appendChild(pairDiv);
    });

    // 4. Tạo khu vực chứa các câu kéo thả (đặt nó ở cột thứ hai)
    const draggableContainer = document.createElement('div');
    draggableContainer.classList.add('simple-sentence'); // Tái sử dụng style box
    draggableContainer.style.borderLeft = '5px solid #ffc107';
    draggableContainer.innerHTML = '<h3>Kéo Câu Học Thuật Từ Đây:</h3>';

    complexSentences.forEach(item => {
        const draggableItem = document.createElement('div');
        draggableItem.classList.add('rewritten-sentence');
        draggableItem.setAttribute('draggable', 'true');
        draggableItem.setAttribute('data-item-id', item.id); // ID nguồn
        draggableItem.textContent = item.text;

        draggableContainer.appendChild(draggableItem);
    });

    // Thêm cột kéo thả vào giao diện (nếu bạn muốn đặt nó riêng biệt)
    // Nếu bạn muốn chia thành 2 cột 1/2, bạn cần sửa lại cấu trúc grid
    // Ở đây, tôi sẽ đưa các câu phức tạp vào các ô DropZone ban đầu để người dùng kéo ra
    // Để giữ thiết kế 2 cột: Cột 1 là Câu Gốc, Cột 2 là các Câu Kéo Thả

    // **Thay đổi cách hiển thị:** Tạo một khu vực kéo thả riêng biệt (Draggable Pool)

    const draggablePool = document.createElement('div');
    draggablePool.classList.add('draggable-pool');
    draggablePool.style.gridColumn = '2'; // Đặt ở cột 2 của grid
    draggablePool.style.gridRow = `1 / span ${indexedData.length}`; // Kéo dài hết chiều dài

    const poolHeader = document.createElement('div');
    poolHeader.classList.add('simple-sentence');
    poolHeader.style.borderLeft = '5px solid #ffc107';
    poolHeader.innerHTML = '<h3>Các Câu Học Thuật (Kéo Thả)</h3>';
    draggablePool.appendChild(poolHeader);

    // Thêm các câu kéo thả đã xáo trộn vào Pool
    complexSentences.forEach(item => {
        const draggableItem = document.createElement('div');
        draggableItem.classList.add('rewritten-sentence');
        draggableItem.setAttribute('draggable', 'true');
        draggableItem.setAttribute('data-item-id', item.id);
        draggableItem.textContent = item.text;
        draggablePool.appendChild(draggableItem);
    });
    
    // Thêm các câu đơn giản lại vào cột 1
    const simpleContainer = document.createElement('div');
    simpleContainer.style.gridColumn = '1';

    indexedData.forEach(pair => {
        const pairDiv = document.createElement('div');
        pairDiv.classList.add('sentence-pair');
        pairDiv.style.flexDirection = 'column'; // Chỉ hiển thị 1 ô

        const simpleDiv = document.createElement('div');
        simpleDiv.classList.add('simple-sentence');
        simpleDiv.innerHTML = `<h3>Câu Gốc ${pair.id}:</h3>${pair.simple}`;
        
        const dropZone = document.createElement('div');
        dropZone.classList.add('drop-zone');
        dropZone.setAttribute('data-target-id', pair.id);
        simpleDiv.appendChild(dropZone);

        pairDiv.appendChild(simpleDiv);
        simpleContainer.appendChild(pairDiv);
    });

    // Thay thế cấu trúc cũ
    dragDropArea.innerHTML = ''; 
    dragDropArea.appendChild(simpleContainer);
    dragDropArea.appendChild(draggablePool);

    // Kích hoạt lại Event Listeners
    activateDragDropListeners();
}


// --- Logic Kéo Thả (Drag and Drop) ---

let draggedItem = null;

function activateDragDropListeners() {
    // Kéo Bắt Đầu
    document.querySelectorAll('.rewritten-sentence').forEach(item => {
        item.addEventListener('dragstart', (e) => {
            draggedItem = item;
            item.classList.add('is-dragging');
            e.dataTransfer.setData('text/plain', item.getAttribute('data-item-id'));
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('is-dragging');
        });
    });

    // Thả
    document.querySelectorAll('.drop-zone').forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            
            // Chỉ chấp nhận 1 item
            if (zone.children.length > 0) {
                // Đẩy item cũ trở lại pool
                document.querySelector('.draggable-pool').appendChild(zone.children[0]);
            }
            
            // Thêm item mới vào drop zone
            if (draggedItem) {
                zone.appendChild(draggedItem);
                draggedItem = null;
            }
        });
    });
}

// --- Logic Kiểm tra Đáp án ---

function checkAnswers() {
    currentScore = 0;
    const dropZones = document.querySelectorAll('.drop-zone');

    dropZones.forEach(zone => {
        zone.classList.remove('correct', 'incorrect');
        
        const targetId = zone.getAttribute('data-target-id');
        const droppedItem = zone.querySelector('.rewritten-sentence');

        if (droppedItem) {
            const itemId = droppedItem.getAttribute('data-item-id');
            
            if (itemId === targetId) {
                zone.classList.add('correct');
                droppedItem.classList.add('correct');
                currentScore++;
            } else {
                zone.classList.add('incorrect');
                droppedItem.classList.add('incorrect');
            }
        }
    });

    updateScore();
    // Vô hiệu hóa nút kiểm tra sau khi kiểm tra để tránh lặp lại
    checkBtn.disabled = true;
    checkBtn.textContent = 'Đã kiểm tra';
}

// --- Cập nhật điểm và Event Listeners ---

function updateScore() {
    scoreDisplay.textContent = `Đúng: ${currentScore} / ${sentenceData.length}`;
}

checkBtn.addEventListener('click', checkAnswers);
resetBtn.addEventListener('click', () => {
    initializeGame();
    checkBtn.disabled = false;
    checkBtn.textContent = 'Kiểm tra Đáp án';
});

// Khởi tạo game khi tải trang
window.onload = initializeGame;