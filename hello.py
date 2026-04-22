import random
import time

fortunes = [
    "Today is a good day to start something small.",
    "A bug you fix today will become a lesson tomorrow.",
    "Your coffee has accepted the quest.",
    "The best code begins with curiosity.",
    "Tiny steps still move the mountain.",
]

print("Opening your Python fortune cookie...")
time.sleep(1)
print()
print("Your fortune:")
print(random.choice(fortunes))


name = "Ravi"
age = 29
print(name)
print(age)

name = input("What is your name? ")
print(name)