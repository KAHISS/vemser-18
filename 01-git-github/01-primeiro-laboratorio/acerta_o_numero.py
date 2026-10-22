from random import randint

numero = randint(0, 100)
count = 0

while True:

    print("="*20)
    escolha = int(input("Escolha um número de 0 a 100: "))

    if escolha < numero:
        print("="*20)
        print("Um pouco mais")
    elif escolha > numero:
        print("="*20)
        print("Um pouco menos")
    else:
        print("="*20)
        print(f"Acertou o número em {count} tentativas")
        break

    count += 1

