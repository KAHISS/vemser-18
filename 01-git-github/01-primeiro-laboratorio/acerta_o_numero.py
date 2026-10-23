from random import randint

limite = 0

while True:
    print("="*20)
    dificuldade = input("Escolha a dificuldade (f/m/d): ")

    match dificuldade.lower().strip():
        case "f": limite = 100; break 
        case "m": limite = 500; break 
        case "d": limite = 1000; break 
        case _: print("opção inválida")

count = 0
numero = randint(0, limite)

while True:

    print("="*20)
    escolha = int(input(f"Escolha um número de 0 a {limite}: "))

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

