$(document).ready(function() {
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
        const tbody = $('#studentTable tbody');
        tbody.empty();
        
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
            tbody.append(tr);
        });

        // Update footer counts
        $('#count12').text(count12);
        $('#count11').text(count11);
        $('#count10').text(count10);
    }

    // Grade change event mapping
    $('#grade').change(function() {
        const selectedGrade = $(this).val();
        const classSelect = $('#classRoom');
        classSelect.empty();
        classSelect.append('<option value="">Chọn lớp học ...</option>');

        if (selectedGrade && classesData[selectedGrade]) {
            classesData[selectedGrade].forEach(cls => {
                classSelect.append(`<option value="${cls}">${cls}</option>`);
            });
        }
    });

    // Validation Helper
    function showError(id, msg) {
        $(`#${id}`).text(msg).fadeIn(200);
    }

    function hideError(id) {
        $(`#${id}`).hide();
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
    $('#btnSave').click(function() {
        let isValid = true;

        // Validate fullName
        const fullName = $('#fullName').val().trim();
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
        const dob = $('#dob').val();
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
        const grade = $('#grade').val();
        if (grade === '') {
            showError('errGrade', 'Khối lớp học bắt buộc phải chọn.');
            isValid = false;
        } else {
            hideError('errGrade');
        }

        // Validate ClassRoom
        const classRoom = $('#classRoom').val();
        if (classRoom === '') {
            showError('errClassRoom', 'Lớp học bắt buộc phải chọn.');
            isValid = false;
        } else {
            hideError('errClassRoom');
        }

        // Validate Scores
        const mathScore = $('#mathScore').val().trim();
        if (!validateScore(mathScore)) {
            showError('errMathScore', 'Điểm không được bỏ trống, tối đa 10 và chỉ có 1-2 số thập phân.');
            isValid = false;
        } else {
            hideError('errMathScore');
        }

        const physicsScore = $('#physicsScore').val().trim();
        if (!validateScore(physicsScore)) {
            showError('errPhysicsScore', 'Điểm không được bỏ trống, tối đa 10 và chỉ có 1-2 số thập phân.');
            isValid = false;
        } else {
            hideError('errPhysicsScore');
        }

        const chemistryScore = $('#chemistryScore').val().trim();
        if (!validateScore(chemistryScore)) {
            showError('errChemistryScore', 'Điểm không được bỏ trống, tối đa 10 và chỉ có 1-2 số thập phân.');
            isValid = false;
        } else {
            hideError('errChemistryScore');
        }

        if (isValid) {
            const student = {
                fullName: fullName,
                gender: $('input[name="gender"]:checked').val(),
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
                $('#btnSave').text('Lưu thông tin');
            } else {
                // Add new
                students.push(student);
            }

            renderTable();
            
            // Reset form fields
            $('#studentForm')[0].reset();
            $('#classRoom').empty().append('<option value="">Chọn lớp học ...</option>');
            $('#fullName').focus();
        }
    });

    // Edit Action
    $(document).on('click', '.btn-edit', function() {
        editingIndex = $(this).data('index');
        const student = students[editingIndex];

        $('#fullName').val(student.fullName);
        $(`input[name="gender"][value="${student.gender}"]`).prop('checked', true);
        $('#dob').val(student.dob);
        
        // Set grade and trigger change to populate classRoom
        $('#grade').val(student.grade).trigger('change');
        
        // After classRooms are populated, set the selected value
        $('#classRoom').val(student.classRoom);
        
        $('#mathScore').val(student.math);
        $('#physicsScore').val(student.physics);
        $('#chemistryScore').val(student.chemistry);

        $('#btnSave').text('Cập nhật Thông tin');
        
        // Scroll up to form
        $('html, body').animate({
            scrollTop: $("#studentForm").offset().top - 50
        }, 500);
    });

    // Delete Action
    $(document).on('click', '.btn-delete', function() {
        if (confirm('Bạn có chắc muốn xóa Row thông tin này không?')) {
            const index = $(this).data('index');
            students.splice(index, 1);
            renderTable();
            
            // Handle case where deleted row was being edited
            if (editingIndex === index) {
                editingIndex = -1;
                $('#btnSave').text('Lưu thông tin');
                $('#studentForm')[0].reset();
                $('#classRoom').empty().append('<option value="">Chọn lớp học ...</option>');
            } else if (editingIndex > index) {
                editingIndex--; // Shift editing index if previous item deleted
            }
        }
    });

    // Search Action
    $('#btnSearch').click(function() {
        const searchKeyword = $('#searchInput').val().trim();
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
    $('#searchInput').keypress(function(e) {
        if (e.which == 13) {
            $('#btnSearch').click();
        }
    });
});
