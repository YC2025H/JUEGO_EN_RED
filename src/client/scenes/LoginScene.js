import Phaser from 'phaser';

import { AssetsPreloader } from '../preloader/AssetsPreloader.js';

export class LoginScene extends Phaser.Scene {
    constructor() {
        super('LoginScene');
    }

    preload() {
        AssetsPreloader.preload(this);
    }

    create() {
        if (!this.sound.get('music')) {
            this.audio = this.sound.add('music', { loop: true, volume: 0.5 });
            this.audio.play();
        }

        const centerX = this.scale.width / 2;
        const centerY = this.scale.height / 2;

        this.add.image(centerX, centerY, 'menu_background').setOrigin(0.5);

        this.add.text(centerX + 400, 270, 'Inserta tu usuario:', {
            fontFamily: 'Font',
            fontSize: '90px',
            color: '#000000'
        }).setOrigin(0.5);

        this.nickname = this.registry.get('nickname') ?? '';
        this.character = this.registry.get('character') ?? 'kiko';

        this.nameBox = this.add.image(centerX + 400, 480, 'Button')
            .setOrigin(0.5)
            .setScale(1.5);
        this.nameText = this.add.text(centerX + 400, 480, '', {
            fontFamily: 'Font',
            fontSize: '40px',
            color: '#000000'
        }).setOrigin(0.5);

        const nextBtn = this.add.image(centerX + 400, 650, 'Button')
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        const NextButton = this.add.text(centerX + 400, 650, 'Entrar', {
            fontFamily: 'Font',
            fontSize: '40px',
            color: '#000000'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
        nextBtn.on('pointerover', () => {
            NextButton.setScale(1.1);
            nextBtn.setScale(1.1);
        });
        nextBtn.on('pointerout', () => {
            NextButton.setScale(1);
            nextBtn.setScale(1);
        })
        nextBtn.on('pointerdown', () => this.login());
        const audiob = this.sound.add('buttonEffect', { loop: false, volume: 1 });
        audiob.play();

        const changeBtn = this.add.image(centerX + 600, 850, 'Button')
            .setScale(0.5)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        this.characterText = this.add.text(centerX + 300, 850, '', {
            fontFamily: 'Font',
            fontSize: '40px',
            color: '#000000'
        }).setOrigin(0.5);

        const ChangeButton = this.add.text(centerX + 600, 850, 'Cambiar', {
            fontFamily: 'Font',
            fontSize: '40px',
            color: '#000000'
        }).setScale(0.5)
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
        changeBtn.on('pointerover', () => {
            ChangeButton.setScale(0.6);
            changeBtn.setScale(0.6);
        });
        changeBtn.on('pointerout', () => {
            ChangeButton.setScale(0.5);
            changeBtn.setScale(0.5);
        })
        changeBtn.on('pointerdown', () => {
            this.character = this.character === 'kiko' ? 'kika' : 'kiko';
            this.refresh();
        });
        const audioC = this.sound.add('buttonEffect', { loop: false, volume: 1 });
        audioC.play();

        this.input.keyboard.on('keydown', (event) => {
            if (event.key === 'Enter') {
                this.login();
            } else if (event.key === 'Backspace') {
                this.nickname = this.nickname.slice(0, -1);
            } else if (
                /^[A-Za-z0-9_]$/.test(event.key) &&
                this.nickname.length < 12
            ) {
                this.nickname += event.key;
            }

            this.refresh();
        });

        this.refresh();


    }
    refresh() {
        this.nameText.setText(`${this.nickname}_`);
        this.characterText.setText(
            `Personaje: ${this.character === 'kiko' ? 'Kiko' : 'Kika'}`
        );
    }
    login() {
        if (this.nickname.trim() === '') {
            return;
        }

        // Guardar datos en Phaser
        this.registry.set('nickname', this.nickname);
        this.registry.set('character', this.character);

        // Cambiar de escena
        this.scene.start('InstrucAimScene');
    }

}
