from random import randint

numero = randint(0, 100)
count = 0

while True:

    escolha = int(input("Escolha um número de 0 a 100: "))

    if escolha < numero:
        print("Um pouco mais")
    elif escolha > numero:
        print("Um pouco menos")
    else:
        print(f"Acertou o número em {count} tentativas")

    count += 1