import urllib.request, urllib.error, json, re

data = json.dumps({
    'first_name': 'Fresh',
    'last_name': 'Manager',
    'role': 'Manager',
    'phone': '9876543210',
    'email': 'freshmanager@example.com',
    'password': 'manager123',
    'address': '123 Fresh St',
    'district': 'Fresh District',
    'city': 'Fresh City',
    'department': 'Service',
    'branch': 'Fresh Branch'
}).encode('utf-8')

req = urllib.request.Request('http://127.0.0.1:8000/api/hr/employees/', data=data, headers={'Content-Type': 'application/json'})

try:
    res = urllib.request.urlopen(req)
    print("SUCCESS:", res.read())
except urllib.error.HTTPError as e:
    html = e.read().decode('utf-8')
    if '<title>' in html:
        match = re.search(r'<title>(.*?)</title>', html, re.DOTALL)
        if match:
            print('Exception:', match.group(1).strip())
            
            import bs4
            soup = bs4.BeautifulSoup(html, 'html.parser')
            exception_value = soup.find('h2', {'class': 'exception_value'})
            if exception_value:
                print(exception_value.text)
    else:
        print('HTTP Error Data:', html)
