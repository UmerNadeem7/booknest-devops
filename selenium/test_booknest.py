import time
import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By

BASE_URL = "http://localhost:8082"

class BookNestTests(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.driver.get(BASE_URL)
        time.sleep(2)

    def tearDown(self):
        self.driver.quit()

    def test_1_homepage_loads(self):
        self.assertIn("BookNest", self.driver.title)
        heading = self.driver.find_element(By.TAG_NAME, "h1").text
        self.assertIn("BookNest", heading)

    def test_2_backend_connected(self):
        status = self.driver.find_element(By.ID, "status").text
        self.assertIn("Connected", status)

    def test_3_add_book(self):
        title = "Selenium Test Book"
        self.driver.find_element(By.ID, "bookTitle").send_keys(title)
        self.driver.find_element(By.ID, "bookAuthor").send_keys("Test Author")
        self.driver.find_element(By.ID, "addBookBtn").click()
        time.sleep(2)
        books = self.driver.find_element(By.ID, "bookList").text
        self.assertIn(title, books)

    def test_4_search_book(self):
        self.driver.find_element(By.ID, "searchBox").send_keys("Clean Code")
        time.sleep(1)
        books = self.driver.find_element(By.ID, "bookList").text
        self.assertIn("Clean Code", books)

if __name__ == "__main__":
    unittest.main(verbosity=2)
