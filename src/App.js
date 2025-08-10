import { useState, useEffect, useRef } from 'react'

// Bu bileşen input alanındaki değişiklikleri izleyerek toplam değişiklik sayısını gösterir. Ancak mevcut kodda sonsuz döngüye neden olan sorun bulunmaktadır.
// Görevler:
// 1. useEffect içindeki sonsuz döngüyü düzeltin ve yalnızca value state'i değiştiğinde count değerini güncelleyin.
//    - useEffect bağımlılık array'ini doğru bir şekilde ayarlayın.
// 2. Input alanına her değişiklik yapıldığında, "Toplam değişiklikler" değeri doğru şekilde artmalıdır.
// 3. Kullanıcı "value" alanını sıfırlamak için bir "Temizle" butonu ekleyin ve bu butona tıklandığında input değerini temizleyin ve bir değişiklik sayısı artışı yapmayın.
// 4. Kullanıcı "value" alanına yazı yazdıkça yazıyı konsola yazdıran bir console.log ekleyin.

// Bonus:
// - Kullanıcı "value" alanına hızlıca çok fazla değişiklik yaptığında (örneğin 5 değişiklik/3 saniye), uyarı gösterin ("Çok hızlı değişiklik yapıyorsunuz").
// – Toplam değişiklik sayısını 0'a eşitlendiğinde, bu durumu vurgulamak için görsel geri bildirim sağlayın (örn. "Hiç değişiklik yapılmadı" mesajı).
// - count değeri belirli bir eşik değere (örneğin 10) ulaştığında input alanını devre dışı bırakın ve mesaj gösterin (örn. "Maksimum değişiklik sayısına ulaştınız.").

// Tailwind ile ilgili istekler:
// 1. "Toplam değişiklikler" metninin rengini, değişiklik sayısına bağlı olarak dinamik hale getirin (düşük sayılar için yeşil, yüksek sayılar için kırmızı).
// 2. Input alanına yazı yazıldığında, alanın arka plan rengini geçici olarak farklı bir renge dönüştürerek görsel geri bildirim sağlayın.
// 3. "Temizle" butonunu hover ve focus durumları için görsel olarak belirgin hale getirin (arka plan rengini değiştirin veya gölge ekleyin).
// 4. Mobil cihazlar için input alanını daha büyük yapın ve yazı tipi boyutunu optimize edin.
// 5. Input alanı boş olduğunda, alanın kenar çizgisi ve placeholder rengini daha belirgin hale getirin.

export default function InputChanges() {
  const [value, setValue] = useState('')
  const [count, setCount] = useState(0)
  const [warning, setWarning] = useState('')
  const [highlight, setHighlight] = useState(false)
  const changeTimes = useRef([])

  // useEffect(() => {
  //   setCount(c=>c + 1);
  // });

  useEffect(() => {
    if (count === 0 && value === '') return
    console.log(value)

    setCount((pre) => pre + 1)

    setHighlight(true)
    const timer = setTimeout(() => setHighlight(false), 300)

    const now = Date.now()
    changeTimes.current.push(now)
    changeTimes.current = changeTimes.current.filter(
      (time) => now - time <= 3000
    )
    if (changeTimes.current.length >= 5) {
      setWarning('⚠️ Çok hızlı değişiklik yapıyorsunuz')
    } else {
      setWarning('')
    }

    return () => clearTimeout(timer)
  }, [value])

  function handleClear() {
    setValue('')
  }

  const isMaxReached = count >= 10

  const countColor =
    count < 5
      ? 'text-green-600'
      : count < 10
      ? 'text-orange-600'
      : 'text-red-600'

  return (
    <div className="mx-auto max-w-md p-8 space-y-4">
      <label
        htmlFor="changes"
        className={`block text-sm font-medium leading-6 ${countColor}`}
      >
        {count === 0
          ? 'Hiç değişiklik yapılmadı'
          : `Toplam değişiklikler (${count})`}
      </label>

      <div className="mt-2">
        <input
          id="changes"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={isMaxReached}
          placeholder="Bir şeyler yazın..."
          className={`px-2 block w-full rounded-md border-2 py-2 text-gray-900 shadow-sm placeholder:text-gray-500 
            focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg sm:leading-6
            transition-colors duration-300
            ${highlight ? 'bg-yellow-100' : 'bg-white'}
            ${
              value === ''
                ? 'border-gray-400 placeholder:text-gray-400'
                : 'border-gray-300'
            }`}
        />
      </div>

      <button
        onClick={handleClear}
        className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-sm"
      >
        Temizle
      </button>

      {warning && <p className="text-red-500 text-sm">{warning}</p>}

      {isMaxReached && (
        <p className="text-red-700 font-semibold">
          Maksimum değişiklik sayısına ulaştınız.
        </p>
      )}
    </div>
  )
}
