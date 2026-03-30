    let db = JSON.parse(localStorage.getItem('eng_ibrahim_db')) || { students: [], expensesList: [] };

    // تحديث الساعة
    setInterval(() => { document.getElementById('clock').innerText = new Date().toLocaleString('ar-EG'); }, 1000);
    document.getElementById('todayDate').innerText = new Date().toLocaleDateString('ar-EG');

    function save() {
        localStorage.setItem('eng_ibrahim_db', JSON.stringify(db));
        renderAll();
    }

    // إضافة طالب
    document.getElementById('studentForm').onsubmit = (e) => {
        e.preventDefault();
        db.students.push({
            id: Date.now(),
            name: document.getElementById('stdName').value,
            course: document.getElementById('stdCourse').value,
            group: document.getElementById('stdGroup').value,
            date: new Date().toLocaleDateString('ar-EG'),
            att: 0, abs: 0, paid: 0
        });
        save(); e.target.reset();
    };

    // إضافة مصروف
    document.getElementById('expForm').onsubmit = (e) => {
        e.preventDefault();
        db.expensesList.push({
            detail: document.getElementById('expDetail').value,
            amount: parseFloat(document.getElementById('expAmount').value)
        });
        save(); e.target.reset();
    };

    function renderAll() {
        // جدول الطلاب
        document.getElementById('studentTableBody').innerHTML = db.students.map(s => `
            <tr><td><b>${s.name}</b></td><td>${s.course}</td><td>${s.group}</td><td>${s.date}</td>
            <td><button onclick="del(${s.id})" class="btn btn-sm btn-outline-danger">حذف</button></td></tr>
        `).join('');

        // قائمة الحضور
        document.getElementById('attendanceList').innerHTML = db.students.map(s => `
            <div class="d-flex justify-content-between align-items-center border-bottom py-2">
                <span>${s.name} <small class="text-muted">(${s.course})</small></span>
                <div>
                    <button class="btn btn-sm btn-success" onclick="mark(${s.id},'att')">حضر (${s.att})</button>
                    <button class="btn btn-sm btn-danger" onclick="mark(${s.id},'abs')">غاب (${s.abs})</button>
                </div>
            </div>
        `).join('');

        // المالية والمصروفات
        let totalIncome = db.students.reduce((a, b) => a + b.paid, 0);
        let totalExpenses = db.expensesList.reduce((a, b) => a + b.amount, 0);
        
        document.getElementById('sumIncome').innerText = totalIncome + " ج.م";
        document.getElementById('sumExp').innerText = totalExpenses + " ج.م";
        document.getElementById('netBalance').innerText = (totalIncome - totalExpenses) + " ج.م";

        document.getElementById('expenseTableBody').innerHTML = db.expensesList.map(e => `
            <tr><td>${e.detail}</td><td>${e.amount} ج.م</td></tr>
        `).join('');

        document.getElementById('paymentList').innerHTML = db.students.map(s => `
            <div class="d-flex justify-content-between align-items-center border-bottom py-2">
                <span>${s.name} <small>(دفع: ${s.paid})</small></span>
                <div class="input-group input-group-sm" style="width: 130px;">
                    <input type="number" id="p_${s.id}" class="form-control" placeholder="المبلغ">
                    <button class="btn btn-primary" onclick="pay(${s.id})">✔</button>
                </div>
            </div>
        `).join('');
    }

    function mark(id, type) {
        let s = db.students.find(x => x.id === id);
        type === 'att' ? s.att++ : s.abs++;
        save();
    }

    function pay(id) {
        let val = document.getElementById('p_'+id).value;
        if(val) { db.students.find(x => x.id === id).paid += parseFloat(val); save(); }
    }

    function del(id) { if(confirm('حذف؟')) { db.students = db.students.filter(x => x.id !== id); save(); } }

    renderAll();
