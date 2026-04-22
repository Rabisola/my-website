#replace
price = "1234,56" 
print(price.replace(",","."))

phone = "175-2343-5432"
print(phone.replace("-","/"))
print(phone.replace("-"," "))

price = "$1,234.56"
print(price.replace("$","").replace(",",""))

price= "22,89"
print(price.replace(",","."))
date = "22/09/2023"
print(date.replace("/","-"))

phn_number = "+49(176)123-4567"
print(phn_number.replace("+","").replace("(","").replace(")","").replace("-",""))
#join_strings
first_name = "Ravi"
Last_name = "Teja"
full_name = first_name + " " + Last_name
print(full_name)

folder = "C:/users/Ravi"
file = "report.csv"
full_path = folder + "/" + file
print(full_path)

#f_strings
name = "Ravi"
age = 25
is_student = False
print ("my name is " + str(name) + "I am "+ str( age) + "years old,and student statue is " + str(is_student) +".")
print(f"my name is {name} I am {age} years old, and student status is {is_student}")

print(f"my name is {name}")
sale = 5000
cost = 4000
profit = sale -cost
print(f"profit is {sale-cost}")
print(profit)

#split
stamp = ("2023-09-22 10:30:45")
print(stamp.split(" "))
date = ("2023-09-22")
print(date.split("-"))
name ="Ranjan kumar sahoo"
print(name.split(" "))
file = "1234,Max,USA,1970-10-05,M"
print(file.split(","))

#string repetation
print("Ravi\n"*3)


#indexing and slicing
#Each character haa a positiona ndn we call it index,
# #2types index 1. Posetive Index and nagetive index it starts from 0
 #ind the word "Hello"
 #posetive index : H-0,e-1,l-2,l-3,o-4
    #nagetive index : o-(-1),l-(-2),l-(-3),e-(-4),H-(-5)
name = "Ravi chandra aswin"
#extract the first character
print(name[0])
print(name[7])
print(name[-9])
print(name [5:12])
date = "2023-09-22"
print(date[:4])
print(date[-2:])
#remove whitespaces(strip() removes both leading and trailing whitespaces, lstrip() removes only leading whitespaces, rstrip() removes only trailing whitespaces)
name = "  raviteja"
print(name.lstrip())
name = ("Raviteja  ")
print(name.rstrip())

name = "  Ravi teja  "
print(name.strip())
name = "###raviteja###"
print(name.strip("#"))

text = "    engineering"
print(len(text))
print(len(text.strip()))
nr_of_sapes = len(text) - len(text.strip())
is_clean = len(text) == len(text.strip())
print("nr of space is :",nr_of_sapes)
print("is my data clean :",is_clean)
#case conversatations
text = "python is easy to learn"
print(text.upper())
text2 = "PYTHON IS EASY TO LEARN"
print(text2.lower())

search = " Email "
data = "eMail"
print(search.lower() == data.lower())
print(search.lower().strip() == data.lower().strip())

#searching
phone = "+91(123)456-7890"
print(phone.startswith("+91"))

email = "sandy@gmail.com"
print(email.endswith("gmail.com"))

print("@" in email)
#find()
phone1 = "+48-1761234567"
phone2 = "48-645-16448"
phone3 = "0048-645-16548"

print(phone1[phone1.find("-")+1:])
print(phone2[phone2.find("-")+1:])
print(phone3[phone3.find("-")+1:])
print(phone1.find("-"))

#validate
country = "India"
print(country.isalpha())
number = "12345687--2"
print(number.isnumeric())