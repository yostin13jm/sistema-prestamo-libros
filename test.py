from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.edge.service import Service
import time

service = Service("C:\\Users\\almon\\Downloads\\WebDriver\\msedgedriver.exe")
driver = webdriver.Edge(service=service)

driver.get("file:///C:/Users/almon/OneDrive/Escritorio/library-system/index.html")

# -------- REGISTRAR LIBRO --------
driver.find_element(By.ID, "title").send_keys("El Quijote")
driver.find_element(By.ID, "author").send_keys("Miguel de Cervantes")
driver.find_element(By.XPATH, "//button[text()='Agregar']").click()

alert = driver.switch_to.alert
print("Alerta libro:", alert.text)
alert.accept()
time.sleep(5)

# -------- REGISTRAR USUARIO --------
driver.find_element(By.ID, "userName").send_keys("Juan")
driver.find_element(By.XPATH, "//div[@class='card'][2]//button[text()='Agregar']").click()

alert = driver.switch_to.alert
print("Alerta usuario:", alert.text)
alert.accept()
time.sleep(5)

# -------- CREAR PRÉSTAMO --------
driver.find_element(By.ID, "bookSelect").click()
driver.find_element(By.ID, "userSelect").click()
driver.find_element(By.XPATH, "//div[@class='card'][3]//button[text()='Prestar']").click()

alert = driver.switch_to.alert
print("Alerta préstamo:", alert.text)
alert.accept()
time.sleep(5)

# -------- DEVOLVER LIBRO --------
driver.find_element(By.XPATH, "//button[contains(text(),'Devolver')]").click()

alert = driver.switch_to.alert
print("Alerta devolución:", alert.text)
alert.accept()
time.sleep(5)

# -------- VERIFICAR RESULTADO --------
print("Libros:", driver.find_element(By.ID, "bookList").text)
print("Usuarios:", driver.find_element(By.ID, "userList").text)
print("Préstamos:", driver.find_element(By.ID, "loanList").text)

time.sleep(10)
driver.quit()
