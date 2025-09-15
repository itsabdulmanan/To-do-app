
    let arr = [];

    function renderlist() {
      let list = document.getElementById("tasks");
      list.innerHTML = "";

      arr.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task;

        let btn1 = document.createElement("button");
        btn1.textContent = "Delete";

        let btn2 = document.createElement("button");
        btn2.textContent = "Edit";

       
        btn2.addEventListener("click", function () {
          let newTask = document.getElementById("taskinput").value.trim();
          if (newTask === "") {
            Swal.fire({
              icon: 'warning',
              title: 'Oops!',
              text: 'Write something first',
              confirmButtonColor: '#3085d6'
            });
          } else {
            li.firstChild.textContent = newTask;
            document.getElementById("taskinput").value = "";
          }
        });

        btn1.addEventListener("click", function () {
          arr.splice(index, 1);
          renderlist();
        });

        li.appendChild(btn1);
        li.appendChild(btn2);
        list.appendChild(li);
      });
    }


    function addtasks() {
      document.getElementById("addtask").addEventListener("click", function () {
        let input = document.getElementById("taskinput").value.trim();
        if (input === "") {
          Swal.fire({
            icon: 'warning',
            title: 'Oops!',
            text: 'Please add something',
            confirmButtonColor: '#3085d6'
          });
        } else {
          arr.push(input);
          document.getElementById("taskinput").value = "";
          renderlist();
        }
      });
    }

    
    function deletebtn() {
      document.getElementById("deletetasks").addEventListener("click", function () {
        if (arr.length === 0) return;
        Swal.fire({
          title: 'Are you sure?',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete all!',
          cancelButtonText: 'No, keep them'
        }).then((result) => {
          if (result.isConfirmed) {
            arr = [];
            renderlist();
            Swal.fire('Deleted!', 'All tasks have been deleted.', 'success');
          }
        });
      });
    }

    addtasks();
    deletebtn();
