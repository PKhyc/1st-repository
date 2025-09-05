#!/usr/bin/env node

/**
 * 学生信息管理系统
 * 功能：添加、查询、修改、删除学生信息
 * 数据存储在内存数组中
 */

class StudentManagementSystem {
    constructor() {
        this.students = []; // 存储学生信息的数组
        this.init();
    }

    /**
     * 初始化系统，显示欢迎信息和功能菜单
     */
    init() {
        console.log('🎓 欢迎使用学生信息管理系统！');
        console.log('================================');
        this.showMenu();
    }

    /**
     * 显示功能菜单
     */
    showMenu() {
        console.log('\n请选择操作：');
        console.log('1. 添加学生');
        console.log('2. 查询学生');
        console.log('3. 修改学生');
        console.log('4. 删除学生');
        console.log('5. 显示所有学生');
        console.log('6. 退出系统');
        console.log('================================');
        
        this.promptUser();
    }

    /**
     * 提示用户输入选择
     */
    promptUser() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        readline.question('请输入选项编号 (1-6): ', (choice) => {
            readline.close();
            this.handleChoice(choice);
        });
    }

    /**
     * 处理用户选择
     * @param {string} choice - 用户选择的选项编号
     */
    handleChoice(choice) {
        switch (choice) {
            case '1':
                this.addStudent();
                break;
            case '2':
                this.queryStudent();
                break;
            case '3':
                this.modifyStudent();
                break;
            case '4':
                this.deleteStudent();
                break;
            case '5':
                this.showAllStudents();
                break;
            case '6':
                console.log('👋 感谢使用学生信息管理系统，再见！');
                process.exit(0);
                break;
            default:
                console.log('❌ 无效选项，请重新选择！');
                this.showMenu();
                break;
        }
    }

    /**
     * 添加学生信息
     */
    addStudent() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\n📝 添加学生信息');
        console.log('----------------');

        readline.question('请输入学号: ', (studentId) => {
            // 检查学号是否已存在
            if (this.findStudentByID(studentId)) {
                console.log('❌ 学号已存在，请重新输入！');
                readline.close();
                this.addStudent();
                return;
            }

            readline.question('请输入姓名: ', (name) => {
                readline.question('请输入年龄: ', (age) => {
                    readline.question('请输入专业: ', (major) => {
                        // 验证年龄是否为数字
                        if (isNaN(age) || age <= 0) {
                            console.log('❌ 年龄必须为正整数！');
                            readline.close();
                            this.addStudent();
                            return;
                        }

                        const student = {
                            studentId: studentId.trim(),
                            name: name.trim(),
                            age: parseInt(age),
                            major: major.trim()
                        };

                        this.students.push(student);
                        console.log('✅ 学生信息添加成功！');
                        console.log(`添加的学生信息：学号: ${student.studentId}, 姓名: ${student.name}, 年龄: ${student.age}, 专业: ${student.major}`);
                        
                        readline.close();
                        this.showMenu();
                    });
                });
            });
        });
    }

    /**
     * 查询学生信息
     */
    queryStudent() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\n🔍 查询学生信息');
        console.log('----------------');

        readline.question('请输入要查询的学号: ', (studentId) => {
            const student = this.findStudentByID(studentId.trim());
            
            if (student) {
                console.log('✅ 找到学生信息：');
                console.log(`学号: ${student.studentId}`);
                console.log(`姓名: ${student.name}`);
                console.log(`年龄: ${student.age}`);
                console.log(`专业: ${student.major}`);
            } else {
                console.log('❌ 未找到该学号对应的学生信息！');
            }
            
            readline.close();
            this.showMenu();
        });
    }

    /**
     * 修改学生信息
     */
    modifyStudent() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\n✏️  修改学生信息');
        console.log('----------------');

        readline.question('请输入要修改的学号: ', (studentId) => {
            const student = this.findStudentByID(studentId.trim());
            
            if (!student) {
                console.log('❌ 未找到该学号对应的学生信息！');
                readline.close();
                this.showMenu();
                return;
            }

            console.log('当前学生信息：');
            console.log(`学号: ${student.studentId}, 姓名: ${student.name}, 年龄: ${student.age}, 专业: ${student.major}`);
            console.log('\n请输入新的信息（直接回车保持原值）：');

            readline.question(`新的年龄 [${student.age}]: `, (newAge) => {
                readline.question(`新的专业 [${student.major}]: `, (newMajor) => {
                    // 更新年龄（如果输入了新的有效年龄）
                    if (newAge.trim() !== '') {
                        if (isNaN(newAge) || newAge <= 0) {
                            console.log('❌ 年龄必须为正整数，保持原值！');
                        } else {
                            student.age = parseInt(newAge);
                        }
                    }

                    // 更新专业（如果输入了新的专业）
                    if (newMajor.trim() !== '') {
                        student.major = newMajor.trim();
                    }

                    console.log('✅ 学生信息修改成功！');
                    console.log(`修改后的信息：学号: ${student.studentId}, 姓名: ${student.name}, 年龄: ${student.age}, 专业: ${student.major}`);
                    
                    readline.close();
                    this.showMenu();
                });
            });
        });
    }

    /**
     * 删除学生信息
     */
    deleteStudent() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\n🗑️  删除学生信息');
        console.log('----------------');

        readline.question('请输入要删除的学号: ', (studentId) => {
            const index = this.students.findIndex(student => student.studentId === studentId.trim());
            
            if (index === -1) {
                console.log('❌ 未找到该学号对应的学生信息！');
            } else {
                const deletedStudent = this.students[index];
                this.students.splice(index, 1);
                console.log('✅ 学生信息删除成功！');
                console.log(`删除的学生信息：学号: ${deletedStudent.studentId}, 姓名: ${deletedStudent.name}`);
            }
            
            readline.close();
            this.showMenu();
        });
    }

    /**
     * 显示所有学生信息
     */
    showAllStudents() {
        console.log('\n📊 所有学生信息');
        console.log('================');

        if (this.students.length === 0) {
            console.log('暂无学生信息！');
        } else {
            this.students.forEach((student, index) => {
                console.log(`${index + 1}. 学号: ${student.studentId}, 姓名: ${student.name}, 年龄: ${student.age}, 专业: ${student.major}`);
            });
        }

        this.showMenu();
    }

    /**
     * 根据学号查找学生
     * @param {string} studentId - 学号
     * @returns {Object|null} 找到的学生对象或null
     */
    findStudentByID(studentId) {
        return this.students.find(student => student.studentId === studentId);
    }

    /**
     * 运行测试用例
     */
    runTest() {
        console.log('\n🧪 开始运行测试用例...');
        console.log('======================');

        // 测试数据
        const testStudent = {
            studentId: '2023001',
            name: '张三',
            age: 20,
            major: '计算机科学'
        };

        // 1. 添加学生
        console.log('1. 测试添加学生...');
        this.students.push(testStudent);
        console.log('✅ 添加成功');

        // 2. 查询学生
        console.log('2. 测试查询学生...');
        const foundStudent = this.findStudentByID('2023001');
        if (foundStudent) {
            console.log('✅ 查询成功');
            console.log(`   学号: ${foundStudent.studentId}, 姓名: ${foundStudent.name}`);
        }

        // 3. 修改学生
        console.log('3. 测试修改学生...');
        if (foundStudent) {
            foundStudent.major = '软件工程';
            foundStudent.age = 21;
            console.log('✅ 修改成功');
            console.log(`   新专业: ${foundStudent.major}, 新年龄: ${foundStudent.age}`);
        }

        // 4. 删除学生
        console.log('4. 测试删除学生...');
        const index = this.students.findIndex(s => s.studentId === '2023001');
        if (index !== -1) {
            this.students.splice(index, 1);
            console.log('✅ 删除成功');
        }

        console.log('\n🎉 所有测试用例执行完成！');
        console.log('当前学生数量:', this.students.length);
    }
}

// 创建系统实例并启动
const system = new StudentManagementSystem();

// 导出系统类，便于测试
module.exports = StudentManagementSystem;