document.addEventListener('DOMContentLoaded', function() {
    const headerHtml = `
        <header>
            <div class="logo">
                <img src="images/logo.png" alt="Logo">
                <h1>My Learning Journal</h1>
            </div>
            <nav>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About Me</a></li>
                </ul>
            </nav>
        </header>`;

    document.body.insertAdjacentHTML('afterbegin', headerHtml);
});