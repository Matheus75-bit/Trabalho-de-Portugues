const questions = [
            { q: "___ cachorro está dormindo no sofá.", options: ["O", "A", "Um", "Uma"], correct: 0 },
            { q: "Preciso comprar ___ computador novo.", options: ["o", "a", "um", "uma"], correct: 2 },
            { q: "___ meninas estão brincando no parque.", options: ["O", "As", "Um", "Umas"], correct: 1 },
            { q: "Vi ___ estrela cadente ontem à noite.", options: ["o", "a", "um", "uma"], correct: 3 },
            { q: "___ livros que você me emprestou são ótimos.", options: ["Os", "As", "Uns", "Umas"], correct: 0 },
            { q: "Encontrei ___ moedas antigas no porão.", options: ["os", "as", "uns", "umas"], correct: 3 },
            { q: "___ casa na esquina está à venda.", options: ["O", "A", "Um", "Uma"], correct: 1 },
            { q: "Comprei ___ flores para decorar a sala.", options: ["os", "as", "uns", "umas"], correct: 3 },
            { q: "___ professor explicou a matéria muito bem.", options: ["O", "A", "Um", "Uma"], correct: 0 },
            { q: "Conheci ___ pessoa muito interessante hoje.", options: ["o", "a", "um", "uma"], correct: 3 }
        ];

        let currentQuestion = 0;
        let score = 0;
        let answered = false;

        function goToGame() {
            document.getElementById('mainPage').style.display = 'none';
            document.getElementById('gamePage').style.display = 'block';
            window.scrollTo(0, 0);
            resetGame();
            loadQuestion();
        }

        function goToMain() {
            document.getElementById('mainPage').style.display = 'block';
            document.getElementById('gamePage').style.display = 'none';
            window.scrollTo(0, 0);
        }

        function resetGame() {
            currentQuestion = 0;
            score = 0;
            answered = false;
            document.getElementById('score').textContent = score;
            document.getElementById('total').textContent = questions.length;
        }

        function loadQuestion() {
            if (currentQuestion >= questions.length) {
                showResults();
                return;
            }

            answered = false;
            const q = questions[currentQuestion];
            document.getElementById('question').textContent = q.q;
            document.getElementById('feedback').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'none';

            const optionsDiv = document.getElementById('options');
            optionsDiv.innerHTML = '';

            q.options.forEach((option, index) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = option;
                btn.onclick = () => checkAnswer(index);
                optionsDiv.appendChild(btn);
            });
        }

        function checkAnswer(selected) {
            if (answered) return;
            answered = true;

            const q = questions[currentQuestion];
            const buttons = document.querySelectorAll('#options .option-btn');
            const feedback = document.getElementById('feedback');

            buttons.forEach((btn, index) => {
                btn.style.pointerEvents = 'none';
                if (index === q.correct) {
                    btn.classList.add('correct');
                } else if (index === selected) {
                    btn.classList.add('incorrect');
                }
            });

            if (selected === q.correct) {
                score++;
                feedback.className = 'feedback correct';
                feedback.textContent = '✅ Correto! Muito bem!';
            } else {
                feedback.className = 'feedback incorrect';
                feedback.textContent = `❌ Incorreto! A resposta certa é: ${q.options[q.correct]}`;
            }

            feedback.style.display = 'block';
            document.getElementById('score').textContent = score;
            document.getElementById('nextBtn').style.display = 'block';
        }

        function nextQuestion() {
            currentQuestion++;
            loadQuestion();
        }

        function showResults() {
            const percentage = (score / questions.length * 100).toFixed(0);
            let message = '';
            
            if (percentage >= 90) {
                message = '🏆 Excelente! Você domina os artigos!';
            } else if (percentage >= 70) {
                message = '👏 Muito bom! Continue praticando!';
            } else if (percentage >= 50) {
                message = '👍 Bom trabalho! Revise e tente novamente!';
            } else {
                message = '📚 Continue estudando! Você vai melhorar!';
            }

            document.getElementById('question').innerHTML = `
                <h2>Resultado Final</h2>
                <p style="font-size: 2em; margin: 20px 0;">${score} / ${questions.length}</p>
                <p style="font-size: 1.5em;">${percentage}%</p>
                <p style="margin-top: 20px;">${message}</p>
            `;
            document.getElementById('options').innerHTML = `
                <button class="option-btn" onclick="resetGame(); loadQuestion();" style="grid-column: 1 / -1;">
                    🔄 Jogar Novamente
                </button>
            `;
            document.getElementById('feedback').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'none';
        }