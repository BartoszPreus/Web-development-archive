# generowanie dowolnego hasla w jakims przedziale znakowym z losowo wybieranymi znakami w środku

import random
lower_case = "abcdefghijklmnouprstuwxyz"
upper_case = "ABCDEFGHIJKLMNOUPRSTUWXYZ"
number = "0123456789"
symbols = "@#$%&*/\?"
Use_for = lower_case + upper_case + number + symbols
lenght_for_pass = 10
password = "".join(random.sample(Use_for, lenght_for_pass))
print("Twoje hasło zostalo wygenerowane i wygląda tak: ", password)