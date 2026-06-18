document.addEventListener('DOMContentLoaded', function() {
    let students = [];
    let editingIndex = -1;

    const classesData = {
        "12": ["12A", "12B"],
        "11": ["11A", "11B"],
        "10": ["10A", "10B"]
    };

    // Format date string from YYYY-MM-DD to DD/MM/YYYY
    function formatDate(dateStr) {
        const parts = dateStr.split('-');
        if (parts.length === 3) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
        return dateStr;
    }

    // Render table
    function renderTable(dataToRender = students) {
        const tbody = document.querySelector('#studentTable tbody');
        tbody.innerHTML = '';
        
        let count12 = 0, count11 = 0, count10 = 0;

        dataToRender.forEach((student, index) => {
            const math = parseFloat(student.math);
            const physics = parseFloat(student.physics);
            const chemistry = parseFloat(student.chemistry);
            const avg = ((math + physics + chemistry) / 3).toFixed(2);
            
            if (student.grade === "12") count12++;
            if (student.grade === "11") count11++;
            if (student.grade === "10") count10++;

            const tr = `
                <tr>
                    <td class="text-center align-middle">${index + 1}</td>
                    <td class="align-middle">${student.fullName}</td>
                    <td class="text-center align-middle">${student.gender}</td>
                    <td class="text-center align-middle">${formatDate(student.dob)}</td>
                    <td class="text-center align-middle">${student.grade}</td>
                    <td class="text-center align-middle">${student.classRoom}</td>
                    <td class="text-center align-middle">${student.math}</td>
                    <td class="text-center align-middle">${student.physics}</td>
                    <td class="text-center align-middle">${student.chemistry}</td>
                    <td class="text-center align-middle">${avg}</td>
                    <td class="text-center align-middle action-column">
                        <button class="btn btn-outline-warning btn-sm btn-edit mr-1" data-index="${index}"><i class="far fa-edit"></i></button>
                        <button class="btn btn-outline-danger btn-sm btn-delete" data-index="${index}"><i class="far fa-trash-alt"></i></button>
                    </td>
                </tr>
            `;
            tbody.insertAdjacentHTML('beforeend', tr);
        });

        // Update footer counts
        document.getElementById('count12').textContent = count12;
        document.getElementById('count11').textContent = count11;
        document.getElementById('count10').textContent = count10;
    }

    // Grade change event mapping
    document.getElementById('grade').addEventListener('change', function() {
        const selectedGrade = this.value;
        const classSelect = document.getElementById('classRoom');
        classSelect.innerHTML = '<option value="">Chọn lớp học ...</option>';

        if (selectedGrade && classesData[selectedGrade]) {
            classesData[selectedGrade].forEach(cls => {
                const option = document.createElement('option');
                option.value = cls;
                option.textContent = cls;
                classSelect.appendChild(option);
            });
        }
    });

    // Validation Helper
    function showError(id, msg) {
        const el = document.getElementById(id);
        el.textContent = msg;
        el.style.display = 'block';
    }

    function hideError(id) {
        document.getElementById(id).style.display = 'none';
    }

    function validateScore(scoreStr) {
        if (!scoreStr) return false;
        // Match integers or floats with up to 2 decimal places
        if (!/^\d+(\.\d{1,2})?$/.test(scoreStr)) return false;
        const score = parseFloat(scoreStr);
        if (score < 0 || score > 10) return false;
        return true;
    }

    // Save or Update function
    document.getElementById('btnSave').addEventListener('click', function() {
        let isValid = true;

        // Validate fullName
        const fullNameInput = document.getElementById('fullName');
        const fullName = fullNameInput.value.trim();
        const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỮỰỲỴÝỶỸửữựỳỵỷỹ\s]+$/;
        if (fullName === '') {
            showError('errFullName', 'Họ và tên học sinh không được bỏ trống.');
            isValid = false;
        } else if (!nameRegex.test(fullName)) {
            showError('errFullName', 'Họ và tên chỉ chứa các ký tự alphabet và khoảng trắng.');
            isValid = false;
        } else {
            hideError('errFullName');
        }

        // Validate Date of Birth
        const dob = document.getElementById('dob').value;
        if (dob === '') {
            showError('errDob', 'Ngày sinh bắt buộc phải chọn.');
            isValid = false;
        } else {
            const dobDate = new Date(dob);
            const today = new Date();
            today.setHours(0,0,0,0);
            if (dobDate >= today) {
                showError('errDob', 'Ngày sinh phải nhỏ hơn ngày hiện tại.');
                isValid = false;
            } else {
                hideError('errDob');
            }
        }

        // Validate Grade
        const grade = document.getElementById('grade').value;
        if (grade === '') {
            showError('errGrade', 'Khối lớp học bắt buộc phải chọn.');
            isValid = false;
        } else {
            hideError('errGrade');
        }

        // Validate ClassRoom
        const classRoom = document.getElementById('classRoom').value;
        if (classRoom === '') {
            showError('errClassRoom', 'Lớp học bắt buộc phải chọn.');
            isValid = false;
        } else {
            hideError('errClassRoom');
        }

        // Validate Scores
        const mathScore = document.getElementById('mathScore').value.trim();
        if (!validateScore(mathScore)) {
            showError('errMathScore', 'Điểm không được bỏ trống, tối đa 10 và chỉ có 1-2 số thập phân.');
            isValid = false;
        } else {
            hideError('errMathScore');
        }

        const physicsScore = document.getElementById('physicsScore').value.trim();
        if (!validateScore(physicsScore)) {
            showError('errPhysicsScore', 'Điểm không được bỏ trống, tối đa 10 và chỉ có 1-2 số thập phân.');
            isValid = false;
        } else {
            hideError('errPhysicsScore');
        }

        const chemistryScore = document.getElementById('chemistryScore').value.trim();
        if (!validateScore(chemistryScore)) {
            showError('errChemistryScore', 'Điểm không được bỏ trống, tối đa 10 và chỉ có 1-2 số thập phân.');
            isValid = false;
        } else {
            hideError('errChemistryScore');
        }

        if (isValid) {
            const genderRadio = document.querySelector('input[name="gender"]:checked');
            const student = {
                fullName: fullName,
                gender: genderRadio ? genderRadio.value : '',
                dob: dob,
                grade: grade,
                classRoom: classRoom,
                math: mathScore,
                physics: physicsScore,
                chemistry: chemistryScore
            };

            if (editingIndex >= 0) {
                // Update existing
                students[editingIndex] = student;
                editingIndex = -1;
                document.getElementById('btnSave').textContent = 'Lưu thông tin';
            } else {
                // Add new
                students.push(student);
            }

            renderTable();
            
            // Reset form fields
            document.getElementById('studentForm').reset();
            document.getElementById('classRoom').innerHTML = '<option value="">Chọn lớp học ...</option>';
            fullNameInput.focus();
        }
    });

    // Event Delegation for Edit and Delete
    document.querySelector('#studentTable tbody').addEventListener('click', function(e) {
        const editBtn = e.target.closest('.btn-edit');
        const deleteBtn = e.target.closest('.btn-delete');

        if (editBtn) {
            editingIndex = parseInt(editBtn.getAttribute('data-index'));
            const student = students[editingIndex];

            document.getElementById('fullName').value = student.fullName;
            
            const genderRadio = document.querySelector(`input[name="gender"][value="${student.gender}"]`);
            if(genderRadio) genderRadio.checked = true;

            document.getElementById('dob').value = student.dob;
            
            // Set grade and trigger change to populate classRoom
            const gradeSelect = document.getElementById('grade');
            gradeSelect.value = student.grade;
            gradeSelect.dispatchEvent(new Event('change'));
            
            // After classRooms are populated, set the selected value
            document.getElementById('classRoom').value = student.classRoom;
            
            document.getElementById('mathScore').value = student.math;
            document.getElementById('physicsScore').value = student.physics;
            document.getElementById('chemistryScore').value = student.chemistry;

            document.getElementById('btnSave').textContent = 'Cập nhật Thông tin';
            
            // Scroll up to form
            window.scrollTo({
                top: document.getElementById("studentForm").offsetTop - 50,
                behavior: 'smooth'
            });
        }

        if (deleteBtn) {
            if (confirm('Bạn có chắc muốn xóa Row thông tin này không?')) {
                const index = parseInt(deleteBtn.getAttribute('data-index'));
                students.splice(index, 1);
                renderTable();
                
                // Handle case where deleted row was being edited
                if (editingIndex === index) {
                    editingIndex = -1;
                    document.getElementById('btnSave').textContent = 'Lưu thông tin';
                    document.getElementById('studentForm').reset();
                    document.getElementById('classRoom').innerHTML = '<option value="">Chọn lớp học ...</option>';
                } else if (editingIndex > index) {
                    editingIndex--; // Shift editing index if previous item deleted
                }
            }
        }
    });

    // Search Action
    document.getElementById('btnSearch').addEventListener('click', function() {
        const searchKeyword = document.getElementById('searchInput').value.trim();
        const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỮỰỲỴÝỶỸửữựỳỵỷỹ\s]*$/;
        
        if (searchKeyword !== '' && !nameRegex.test(searchKeyword)) {
            showError('errSearch', 'Họ và tên chỉ chứa các ký tự alphabet và khoảng trắng.');
            return;
        } else {
            hideError('errSearch');
        }

        if (searchKeyword === "") {
            renderTable(students); // Show all if empty
        } else {
            const keywordLower = searchKeyword.toLowerCase();
            const filtered = students.filter(s => s.fullName.toLowerCase().includes(keywordLower));
            renderTable(filtered);
        }
    });
    
    // Allow search on enter key press
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('btnSearch').click();
        }
    });
});
