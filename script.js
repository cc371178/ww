// 粒子系统
class ParticleSystem {
    constructor(container) {
        this.container = container;
        this.particles = [];
        this.maxParticles = 100;
        this.init();
    }

    init() {
        for (let i = 0; i < this.maxParticles; i++) {
            this.createParticle();
        }
        this.animate();
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // 随机位置
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // 随机大小
        const size = Math.random() * 5 + 1;
        
        // 随机颜色
        const colors = ['rgba(0, 240, 255, 0.5)', 'rgba(157, 78, 221, 0.5)', 'rgba(0, 255, 136, 0.5)'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // 随机动画持续时间
        const duration = Math.random() * 6 + 4;
        
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.animationDuration = `${duration}s`;
        
        this.container.appendChild(particle);
        this.particles.push(particle);
        
        // 粒子消失后重新创建
        setTimeout(() => {
            particle.remove();
            this.particles = this.particles.filter(p => p !== particle);
            this.createParticle();
        }, duration * 1000);
    }

    animate() {
        // 鼠标移动效果
        this.container.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width * 100;
            const y = (e.clientY - rect.top) / rect.height * 100;
            
            // 粒子跟随鼠标
            this.particles.forEach(particle => {
                const px = parseFloat(particle.style.left);
                const py = parseFloat(particle.style.top);
                const dx = x - px;
                const dy = y - py;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 20) {
                    const force = (20 - distance) / 20;
                    const newX = px + dx * force * 0.1;
                    const newY = py + dy * force * 0.1;
                    particle.style.left = `${newX}%`;
                    particle.style.top = `${newY}%`;
                }
            });
        });
    }
}

// 滚动动画
function handleScrollAnimations() {
    const elements = document.querySelectorAll('section');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.8 && elementBottom > 0) {
            element.classList.add('fade-in');
        }
    });
}

// 3D卡片交互
function initCardInteractions() {
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            const cardInner = card.querySelector('.card-inner');
            cardInner.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            const cardInner = card.querySelector('.card-inner');
            cardInner.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    });
}

// 神经网络可视化
function initNeuralNetwork() {
    const container = document.querySelector('.neural-network');
    
    // 创建神经元
    for (let i = 0; i < 50; i++) {
        const neuron = document.createElement('div');
        neuron.style.position = 'absolute';
        neuron.style.width = '4px';
        neuron.style.height = '4px';
        neuron.style.backgroundColor = '#00f0ff';
        neuron.style.borderRadius = '50%';
        neuron.style.boxShadow = '0 0 10px #00f0ff';
        neuron.style.left = `${Math.random() * 100}%`;
        neuron.style.top = `${Math.random() * 100}%`;
        container.appendChild(neuron);
    }
    
    // 创建连接线
    const neurons = container.querySelectorAll('div');
    for (let i = 0; i < neurons.length; i++) {
        for (let j = i + 1; j < neurons.length; j++) {
            const distance = getDistance(neurons[i], neurons[j]);
            if (distance < 100) {
                const line = document.createElement('div');
                line.style.position = 'absolute';
                line.style.height = '1px';
                line.style.backgroundColor = `rgba(0, 240, 255, ${0.5 - distance / 200})`;
                
                const x1 = parseFloat(neurons[i].style.left);
                const y1 = parseFloat(neurons[i].style.top);
                const x2 = parseFloat(neurons[j].style.left);
                const y2 = parseFloat(neurons[j].style.top);
                
                const length = distance;
                const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
                
                line.style.width = `${length}px`;
                line.style.left = `${x1}%`;
                line.style.top = `${y1}%`;
                line.style.transformOrigin = '0 0';
                line.style.transform = `rotate(${angle}deg)`;
                
                container.appendChild(line);
            }
        }
    }
}

function getDistance(element1, element2) {
    const x1 = parseFloat(element1.style.left);
    const y1 = parseFloat(element1.style.top);
    const x2 = parseFloat(element2.style.left);
    const y2 = parseFloat(element2.style.top);
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 图表动画
function animateCharts() {
    const chartBars = document.querySelectorAll('.chart-bar');
    
    chartBars.forEach(bar => {
        const height = bar.style.height;
        bar.style.height = '0%';
        
        setTimeout(() => {
            bar.style.height = height;
        }, 500);
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    // 初始化粒子系统
    const particlesContainer = document.getElementById('particles-js');
    if (particlesContainer) {
        new ParticleSystem(particlesContainer);
    }
    
    // 初始化滚动动画
    handleScrollAnimations();
    window.addEventListener('scroll', handleScrollAnimations);
    
    // 初始化卡片交互
    initCardInteractions();
    
    // 初始化神经网络可视化
    initNeuralNetwork();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化图表动画
    setTimeout(animateCharts, 1000);
});

// 添加鼠标跟随效果
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.borderRadius = '50%';
    cursor.style.backgroundColor = 'rgba(0, 240, 255, 0.2)';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.left = `${e.clientX - 10}px`;
    cursor.style.top = `${e.clientY - 10}px`;
    cursor.style.animation = 'fadeOut 1s ease-out forwards';
    
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

// 添加fadeOut动画
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(style);